import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { storeApi } from '@/api/store.api';
import type { UpdateStoreProfileInput } from '@/types';
import toast from 'react-hot-toast';

export const storeKeys = {
  all: ['store'] as const,
  profile: () => [...storeKeys.all, 'profile'] as const,
};

export function useStoreProfile() {
  return useQuery({
    queryKey: storeKeys.profile(),
    queryFn: () => storeApi.get(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useUpdateStoreProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateStoreProfileInput) => storeApi.update(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: storeKeys.all });
      toast.success('Profil toko berhasil diperbarui');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal memperbarui profil toko');
    },
  });
}
