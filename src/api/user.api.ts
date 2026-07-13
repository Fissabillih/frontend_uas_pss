import apiClient from './axios';
import { API_ENDPOINTS } from '@/config/api.config';
import type { ApiResponse, User, UserFilters } from '@/types';

export interface UpdateProfileInput {
  name?: string;
  phone?: string;
  address?: string;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}

export interface AdminUpdateUserInput {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  role?: 'ADMIN' | 'USER';
  isActive?: boolean;
}

export const userApi = {
  getProfile: async () => {
    const res = await apiClient.get<ApiResponse<User>>(API_ENDPOINTS.USER_PROFILE);
    return res.data;
  },

  updateProfile: async (data: UpdateProfileInput) => {
    const res = await apiClient.put<ApiResponse<User>>(API_ENDPOINTS.USER_PROFILE, data);
    return res.data;
  },

  changePassword: async (data: ChangePasswordInput) => {
    const res = await apiClient.put<ApiResponse>(API_ENDPOINTS.USER_CHANGE_PASSWORD, data);
    return res.data;
  },

  getAll: async (filters: UserFilters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value));
      }
    });
    const res = await apiClient.get<ApiResponse<User[]>>(
      `${API_ENDPOINTS.USERS}?${params.toString()}`,
    );
    return res.data;
  },

  getById: async (id: string) => {
    const res = await apiClient.get<ApiResponse<User>>(API_ENDPOINTS.USER_BY_ID(id));
    return res.data;
  },

  adminUpdate: async (id: string, data: AdminUpdateUserInput) => {
    const res = await apiClient.put<ApiResponse<User>>(API_ENDPOINTS.USER_BY_ID(id), data);
    return res.data;
  },

  delete: async (id: string) => {
    const res = await apiClient.delete<ApiResponse>(API_ENDPOINTS.USER_BY_ID(id));
    return res.data;
  },
};
