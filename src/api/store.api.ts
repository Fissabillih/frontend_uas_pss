import apiClient from './axios';
import { API_ENDPOINTS } from '@/config/api.config';
import type { ApiResponse, StoreProfile, UpdateStoreProfileInput } from '@/types';

export const storeApi = {
  get: async () => {
    const res = await apiClient.get<ApiResponse<StoreProfile>>(API_ENDPOINTS.STORE_PROFILE);
    return res.data;
  },

  update: async (data: UpdateStoreProfileInput) => {
    const res = await apiClient.put<ApiResponse<StoreProfile>>(API_ENDPOINTS.STORE_PROFILE, data);
    return res.data;
  },
};
