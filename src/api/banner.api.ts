import apiClient from './axios';
import { API_ENDPOINTS } from '@/config/api.config';
import type { ApiResponse, Banner, BannerFilters, CreateBannerInput, UpdateBannerInput } from '@/types';

export const bannerApi = {
  getAll: async (params: BannerFilters = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, String(value));
      }
    });
    const res = await apiClient.get<ApiResponse<Banner[]>>(
      `${API_ENDPOINTS.BANNERS}?${searchParams.toString()}`,
    );
    return res.data;
  },

  getActive: async () => {
    const res = await apiClient.get<ApiResponse<Banner[]>>(API_ENDPOINTS.BANNERS_ACTIVE);
    return res.data;
  },

  getById: async (id: string) => {
    const res = await apiClient.get<ApiResponse<Banner>>(API_ENDPOINTS.BANNER_BY_ID(id));
    return res.data;
  },

  create: async (data: CreateBannerInput, imageFile?: File) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });
    if (imageFile) {
      formData.append('image', imageFile);
    }
    const res = await apiClient.post<ApiResponse<Banner>>(API_ENDPOINTS.BANNERS, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  update: async (id: string, data: UpdateBannerInput, imageFile?: File) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });
    if (imageFile) {
      formData.append('image', imageFile);
    }
    const res = await apiClient.put<ApiResponse<Banner>>(
      API_ENDPOINTS.BANNER_BY_ID(id),
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    return res.data;
  },

  delete: async (id: string) => {
    const res = await apiClient.delete<ApiResponse>(API_ENDPOINTS.BANNER_BY_ID(id));
    return res.data;
  },
};
