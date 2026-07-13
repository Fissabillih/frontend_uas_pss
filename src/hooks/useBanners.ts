import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bannerApi } from '@/api/banner.api';
import type { BannerFilters, CreateBannerInput, UpdateBannerInput } from '@/types';
import toast from 'react-hot-toast';

export const bannerKeys = {
  all: ['banners'] as const,
  lists: () => [...bannerKeys.all, 'list'] as const,
  list: (params?: object) => [...bannerKeys.lists(), params] as const,
  active: () => [...bannerKeys.all, 'active'] as const,
  detail: (id: string) => [...bannerKeys.all, 'detail', id] as const,
};

export function useBanners(params: BannerFilters = {}) {
  return useQuery({
    queryKey: bannerKeys.list(params),
    queryFn: () => bannerApi.getAll(params),
  });
}

export function useActiveBanners() {
  return useQuery({
    queryKey: bannerKeys.active(),
    queryFn: () => bannerApi.getActive(),
  });
}

export function useBanner(id: string) {
  return useQuery({
    queryKey: bannerKeys.detail(id),
    queryFn: () => bannerApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateBanner() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ data, image }: { data: CreateBannerInput; image?: File }) =>
      bannerApi.create(data, image),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: bannerKeys.all });
      toast.success('Banner berhasil dibuat');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal membuat banner');
    },
  });
}

export function useUpdateBanner() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
      image,
    }: {
      id: string;
      data: UpdateBannerInput;
      image?: File;
    }) => bannerApi.update(id, data, image),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: bannerKeys.all });
      toast.success('Banner berhasil diperbarui');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal memperbarui banner');
    },
  });
}

export function useDeleteBanner() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => bannerApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: bannerKeys.all });
      toast.success('Banner berhasil dihapus');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal menghapus banner');
    },
  });
}
