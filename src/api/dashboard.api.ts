import apiClient from './axios';
import { API_ENDPOINTS } from '@/config/api.config';
import type { ApiResponse, DashboardStats } from '@/types';

export const dashboardApi = {
  getStatistics: async () => {
    const res = await apiClient.get<ApiResponse<DashboardStats>>(API_ENDPOINTS.DASHBOARD_STATS);
    return res.data;
  },
};
