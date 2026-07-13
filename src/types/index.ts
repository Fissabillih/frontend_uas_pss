// ── API Response Types ─────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  meta?: PaginationMeta;
  errors?: ValidationError[];
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ValidationError {
  field: string;
  message: string;
}

// ── Auth Types ─────────────────────────────────────────────

export type Role = 'ADMIN' | 'USER';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  avatarUrl: string | null;
  role: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

// ── Product Types ──────────────────────────────────────────

export type ProductStatus = 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK';
export type SortOrder = 'newest' | 'oldest' | 'price_asc' | 'price_desc' | 'alphabetical';

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  stock: number;
  weight: number | null;
  imageUrl: string | null;
  status: ProductStatus;
  isFeatured: boolean;
  viewCount: number;
  categoryId: string;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  isFavorited?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilters {
  page?: number;
  limit?: number;
  keyword?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: ProductStatus;
  isFeatured?: boolean;
  sort?: SortOrder;
}

export interface CreateProductInput {
  name: string;
  description?: string;
  price: number;
  stock: number;
  weight?: number;
  categoryId: string;
  status?: ProductStatus;
  isFeatured?: boolean;
  imageUrl?: string;
}

export interface UpdateProductInput extends Partial<CreateProductInput> {}

// ── Category Types ─────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  iconUrl: string | null;
  isActive: boolean;
  sortOrder: number;
  productCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryInput {
  name: string;
  description?: string;
  iconUrl?: string;
  isActive?: boolean;
  sortOrder?: number;
}

export interface UpdateCategoryInput extends Partial<CreateCategoryInput> {}

// ── Banner Types ───────────────────────────────────────────

export interface Banner {
  id: string;
  title: string;
  subtitle: string | null;
  imageUrl: string;
  linkUrl: string | null;
  isActive: boolean;
  sortOrder: number;
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBannerInput {
  title: string;
  subtitle?: string;
  imageUrl: string;
  linkUrl?: string;
  isActive?: boolean;
  sortOrder?: number;
}

export interface UpdateBannerInput extends Partial<CreateBannerInput> {}

// ── Store Profile Types ────────────────────────────────────

export interface StoreProfile {
  id: string;
  name: string;
  description: string | null;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: string;
  email: string | null;
  website: string | null;
  logoUrl: string | null;
  bannerUrl: string | null;
  openMonFri: string;
  openSaturday: string;
  openSunday: string;
  isDeliveryFree: boolean;
  deliveryNote: string | null;
  facebookUrl: string | null;
  instagramUrl: string | null;
  whatsappNumber: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateStoreProfileInput {
  name?: string;
  description?: string;
  address?: string;
  city?: string;
  province?: string;
  postalCode?: string;
  phone?: string;
  email?: string;
  website?: string;
  logoUrl?: string;
  bannerUrl?: string;
  openMonFri?: string;
  openSaturday?: string;
  openSunday?: string;
  isDeliveryFree?: boolean;
  deliveryNote?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  whatsappNumber?: string;
}

// ── Favorite Types ─────────────────────────────────────────

export interface Favorite {
  id: string;
  product: Product;
  createdAt: string;
}

// ── Dashboard Types ────────────────────────────────────────

export interface DashboardStats {
  users: {
    total: number;
    admins: number;
    customers: number;
  };
  products: {
    total: number;
    active: number;
    inactive: number;
    outOfStock: number;
  };
  categories: {
    total: number;
  };
  banners: {
    total: number;
  };
  recentFeaturedProducts: Array<{
    id: string;
    name: string;
    price: number;
    stock: number;
    imageUrl: string | null;
    status: ProductStatus;
  }>;
  newestProducts: Array<{
    id: string;
    name: string;
    price: number;
    stock: number;
    imageUrl: string | null;
    status: ProductStatus;
    createdAt: string;
  }>;
  lowStockAlerts: Array<{
    id: string;
    name: string;
    stock: number;
    category: string;
  }>;
}

// ── Query/Filter types ─────────────────────────────────────

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface UserFilters extends PaginationParams {
  keyword?: string;
  role?: Role;
  isActive?: boolean;
}

export interface BannerFilters extends PaginationParams {
  isActive?: boolean;
}
