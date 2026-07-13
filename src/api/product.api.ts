import apiClient from './axios';
import { API_ENDPOINTS } from '@/config/api.config';
import type {
  ApiResponse,
  Product,
  ProductFilters,
  CreateProductInput,
  UpdateProductInput,
} from '@/types';

export const productApi = {
  getAll: async (filters: ProductFilters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value));
      }
    });
    const res = await apiClient.get<ApiResponse<Product[]>>(
      `${API_ENDPOINTS.PRODUCTS}?${params.toString()}`,
    );
    return res.data;
  },

  getFeatured: async (limit = 8) => {
    const res = await apiClient.get<ApiResponse<Product[]>>(
      `${API_ENDPOINTS.PRODUCTS_FEATURED}?limit=${limit}`,
    );
    return res.data;
  },

  getNewest: async (limit = 8) => {
    const res = await apiClient.get<ApiResponse<Product[]>>(
      `${API_ENDPOINTS.PRODUCTS_NEWEST}?limit=${limit}`,
    );
    return res.data;
  },

  getById: async (id: string) => {
    const res = await apiClient.get<ApiResponse<Product>>(API_ENDPOINTS.PRODUCT_BY_ID(id));
    return res.data;
  },

  getBySlug: async (slug: string) => {
    const res = await apiClient.get<ApiResponse<Product>>(API_ENDPOINTS.PRODUCT_BY_SLUG(slug));
    return res.data;
  },

  create: async (data: CreateProductInput, imageFile?: File) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });
    if (imageFile) {
      formData.append('image', imageFile);
    }
    const res = await apiClient.post<ApiResponse<Product>>(API_ENDPOINTS.PRODUCTS, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  update: async (id: string, data: UpdateProductInput, imageFile?: File) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });
    if (imageFile) {
      formData.append('image', imageFile);
    }
    const res = await apiClient.put<ApiResponse<Product>>(
      API_ENDPOINTS.PRODUCT_BY_ID(id),
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    return res.data;
  },

  uploadImage: async (id: string, imageFile: File) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    const res = await apiClient.post<ApiResponse<Product>>(
      API_ENDPOINTS.PRODUCT_IMAGE(id),
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    return res.data;
  },

  delete: async (id: string) => {
    const res = await apiClient.delete<ApiResponse>(API_ENDPOINTS.PRODUCT_BY_ID(id));
    return res.data;
  },
};
