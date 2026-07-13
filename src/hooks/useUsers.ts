import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userApi, AdminUpdateUserInput } from '@/api/user.api';
import type { UserFilters } from '@/types';
import toast from 'react-hot-toast';

export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters?: object) => [...userKeys.lists(), filters] as const,
  detail: (id: string) => [...userKeys.all, 'detail', id] as const,
  profile: () => [...userKeys.all, 'profile'] as const,
};

export function useUsers(filters: UserFilters = {}) {
  return useQuery({
    queryKey: userKeys.list(filters),
    queryFn: () => userApi.getAll(filters),
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userApi.getById(id),
    enabled: !!id,
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: AdminUpdateUserInput }) =>
      userApi.adminUpdate(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: userKeys.all });
      toast.success('Pengguna berhasil diperbarui');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal memperbarui pengguna');
    },
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => userApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: userKeys.all });
      toast.success('Pengguna berhasil dihapus');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal menghapus pengguna');
    },
  });
}
