export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'TB Mulya Abadi';
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';
export const UPLOAD_PATH = import.meta.env.VITE_UPLOAD_PATH || 'http://localhost:3000/uploads';

export const API_ENDPOINTS = {
  // Auth
  AUTH_REGISTER: '/auth/register',
  AUTH_LOGIN: '/auth/login',
  AUTH_LOGOUT: '/auth/logout',
  AUTH_REFRESH: '/auth/refresh-token',
  AUTH_ME: '/auth/me',

  // Products
  PRODUCTS: '/products',
  PRODUCTS_FEATURED: '/products/featured',
  PRODUCTS_NEWEST: '/products/newest',
  PRODUCT_BY_SLUG: (slug: string) => `/products/slug/${slug}`,
  PRODUCT_BY_ID: (id: string) => `/products/${id}`,
  PRODUCT_IMAGE: (id: string) => `/products/${id}/image`,

  // Categories
  CATEGORIES: '/categories',
  CATEGORY_BY_SLUG: (slug: string) => `/categories/slug/${slug}`,
  CATEGORY_BY_ID: (id: string) => `/categories/${id}`,

  // Banners
  BANNERS: '/banners',
  BANNERS_ACTIVE: '/banners/active',
  BANNER_BY_ID: (id: string) => `/banners/${id}`,
  BANNER_IMAGE: (id: string) => `/banners/${id}/image`,

  // Store
  STORE_PROFILE: '/store',

  // Users
  USERS: '/users',
  USER_PROFILE: '/users/profile',
  USER_CHANGE_PASSWORD: '/users/change-password',
  USER_BY_ID: (id: string) => `/users/${id}`,

  // Favorites
  FAVORITES: '/favorites',
  FAVORITE_TOGGLE: (productId: string) => `/favorites/${productId}`,
  FAVORITE_CHECK: (productId: string) => `/favorites/${productId}/check`,

  // Dashboard
  DASHBOARD_STATS: '/dashboard/statistics',
} as const;
