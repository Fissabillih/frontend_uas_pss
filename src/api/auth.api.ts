import apiClient from './axios';
import { API_ENDPOINTS } from '@/config/api.config';
import type { ApiResponse, AuthResponse, LoginInput, RegisterInput } from '@/types';

export const authApi = {
  register: async (data: RegisterInput) => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>(API_ENDPOINTS.AUTH_REGISTER, data);
    return res.data;
  },

  login: async (data: LoginInput) => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>(API_ENDPOINTS.AUTH_LOGIN, data);
    return res.data;
  },

  logout: async (refreshToken: string) => {
    const res = await apiClient.post<ApiResponse>(API_ENDPOINTS.AUTH_LOGOUT, { refreshToken });
    return res.data;
  },

  refreshToken: async (refreshToken: string) => {
    const res = await apiClient.post<ApiResponse<{ accessToken: string; refreshToken: string }>>(
      API_ENDPOINTS.AUTH_REFRESH,
      { refreshToken },
    );
    return res.data;
  },

  me: async () => {
    const res = await apiClient.get<ApiResponse<AuthResponse['user']>>(API_ENDPOINTS.AUTH_ME);
    return res.data;
  },
};
