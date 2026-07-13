import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { favoriteApi } from '@/api/favorite.api';
import type { PaginationParams } from '@/types';
import toast from 'react-hot-toast';

export const favoriteKeys = {
  all: ['favorites'] as const,
  lists: () => [...favoriteKeys.all, 'list'] as const,
  list: (params?: object) => [...favoriteKeys.lists(), params] as const,
  check: (productId: string) => [...favoriteKeys.all, 'check', productId] as const,
};

export function useFavorites(params: PaginationParams = {}) {
  return useQuery({
    queryKey: favoriteKeys.list(params),
    queryFn: () => favoriteApi.getMyFavorites(params),
  });
}

export function useCheckFavorite(productId: string, enabled = true) {
  return useQuery({
    queryKey: favoriteKeys.check(productId),
    queryFn: () => favoriteApi.check(productId),
    enabled: !!productId && enabled,
  });
}

export function useToggleFavorite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (productId: string) => favoriteApi.toggle(productId),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: favoriteKeys.all });
      const msg = data.data?.isFavorited ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit';
      toast.success(msg);
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal mengubah favorit');
    },
  });
}
