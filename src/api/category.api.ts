import apiClient from './axios';
import { API_ENDPOINTS } from '@/config/api.config';
import type {
  ApiResponse,
  Category,
  CreateCategoryInput,
  UpdateCategoryInput,
  PaginationParams,
} from '@/types';

export const categoryApi = {
  getAll: async (params: PaginationParams & { keyword?: string; isActive?: boolean } = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, String(value));
      }
    });
    const res = await apiClient.get<ApiResponse<Category[]>>(
      `${API_ENDPOINTS.CATEGORIES}?${searchParams.toString()}`,
    );
    return res.data;
  },

  getById: async (id: string) => {
    const res = await apiClient.get<ApiResponse<Category>>(API_ENDPOINTS.CATEGORY_BY_ID(id));
    return res.data;
  },

  getBySlug: async (slug: string) => {
    const res = await apiClient.get<ApiResponse<Category>>(API_ENDPOINTS.CATEGORY_BY_SLUG(slug));
    return res.data;
  },

  create: async (data: CreateCategoryInput) => {
    const res = await apiClient.post<ApiResponse<Category>>(API_ENDPOINTS.CATEGORIES, data);
    return res.data;
  },

  update: async (id: string, data: UpdateCategoryInput) => {
    const res = await apiClient.put<ApiResponse<Category>>(
      API_ENDPOINTS.CATEGORY_BY_ID(id),
      data,
    );
    return res.data;
  },

  delete: async (id: string) => {
    const res = await apiClient.delete<ApiResponse>(API_ENDPOINTS.CATEGORY_BY_ID(id));
    return res.data;
  },
};
