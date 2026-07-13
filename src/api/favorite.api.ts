import apiClient from './axios';
import { API_ENDPOINTS } from '@/config/api.config';
import type { ApiResponse, Favorite, PaginationParams } from '@/types';

export const favoriteApi = {
  getMyFavorites: async (params: PaginationParams = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) searchParams.append(key, String(value));
    });
    const res = await apiClient.get<ApiResponse<Favorite[]>>(
      `${API_ENDPOINTS.FAVORITES}?${searchParams.toString()}`,
    );
    return res.data;
  },

  toggle: async (productId: string) => {
    const res = await apiClient.post<ApiResponse<{ isFavorited: boolean }>>(
      API_ENDPOINTS.FAVORITE_TOGGLE(productId),
    );
    return res.data;
  },

  check: async (productId: string) => {
    const res = await apiClient.get<ApiResponse<{ isFavorited: boolean }>>(
      API_ENDPOINTS.FAVORITE_CHECK(productId),
    );
    return res.data;
  },
};
