import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productApi } from '@/api/product.api';
import type { ProductFilters, CreateProductInput, UpdateProductInput } from '@/types';
import toast from 'react-hot-toast';

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters: ProductFilters) => [...productKeys.lists(), filters] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  slug: (slug: string) => [...productKeys.all, 'slug', slug] as const,
  featured: (limit?: number) => [...productKeys.all, 'featured', limit] as const,
  newest: (limit?: number) => [...productKeys.all, 'newest', limit] as const,
};

export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => productApi.getAll(filters),
  });
}

export function useFeaturedProducts(limit = 8) {
  return useQuery({
    queryKey: productKeys.featured(limit),
    queryFn: () => productApi.getFeatured(limit),
  });
}

export function useNewestProducts(limit = 8) {
  return useQuery({
    queryKey: productKeys.newest(limit),
    queryFn: () => productApi.getNewest(limit),
  });
}

export function useProduct(id: string, enabled = true) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productApi.getById(id),
    enabled: !!id && enabled,
  });
}

export function useProductBySlug(slug: string, enabled = true) {
  return useQuery({
    queryKey: productKeys.slug(slug),
    queryFn: () => productApi.getBySlug(slug),
    enabled: !!slug && enabled,
  });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ data, image }: { data: CreateProductInput; image?: File }) =>
      productApi.create(data, image),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: productKeys.all });
      toast.success('Produk berhasil dibuat');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal membuat produk');
    },
  });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data, image }: { id: string; data: UpdateProductInput; image?: File }) =>
      productApi.update(id, data, image),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: productKeys.all });
      toast.success('Produk berhasil diperbarui');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal memperbarui produk');
    },
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => productApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: productKeys.all });
      toast.success('Produk berhasil dihapus');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Gagal menghapus produk');
    },
  });
}
