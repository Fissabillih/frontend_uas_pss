import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { AuthGuard, AdminGuard, GuestGuard } from '@/guards/AuthGuard';

// ── Page loading spinner ───────────────────────────────────
function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function withSuspense(Component: React.ComponentType) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

// ── Public pages (lazy) ────────────────────────────────────
const HomePage            = lazy(() => import('@/pages/public/HomePage'));
const ProductsPage        = lazy(() => import('@/pages/public/ProductsPage'));
const ProductDetailPage   = lazy(() => import('@/pages/public/ProductDetailPage'));
const CategoriesPage      = lazy(() => import('@/pages/public/CategoriesPage'));
const CategoryDetailPage  = lazy(() => import('@/pages/public/CategoryDetailPage'));
const AboutPage           = lazy(() => import('@/pages/public/AboutPage'));
const ContactPage         = lazy(() => import('@/pages/public/ContactPage'));

// ── Auth pages ─────────────────────────────────────────────
const LoginPage           = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage        = lazy(() => import('@/pages/auth/RegisterPage'));
const GoogleCallbackPage  = lazy(() => import('@/pages/auth/GoogleCallbackPage'));

// ── User pages ─────────────────────────────────────────────
const ProfilePage   = lazy(() => import('@/pages/user/ProfilePage'));
const FavoritesPage = lazy(() => import('@/pages/user/FavoritesPage'));

// ── Admin pages ────────────────────────────────────────────
const DashboardPage       = lazy(() => import('@/pages/admin/DashboardPage'));
const ProductsAdminPage   = lazy(() => import('@/pages/admin/ProductsAdminPage'));
const CategoriesAdminPage = lazy(() => import('@/pages/admin/CategoriesAdminPage'));
const BannersAdminPage    = lazy(() => import('@/pages/admin/BannersAdminPage'));
const StoreAdminPage      = lazy(() => import('@/pages/admin/StoreAdminPage'));
const UsersAdminPage      = lazy(() => import('@/pages/admin/UsersAdminPage'));
const FavoritesAdminPage  = lazy(() => import('@/pages/admin/FavoritesAdminPage'));
const ReportsPage         = lazy(() => import('@/pages/admin/ReportsPage'));

// ── 404 ────────────────────────────────────────────────────
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

// ── Router definition ──────────────────────────────────────
const router = createBrowserRouter([
  {
    // Public routes with Navbar + Footer
    element: <PublicLayout />,
    children: [
      { index: true,      element: withSuspense(HomePage) },
      { path: 'products', element: withSuspense(ProductsPage) },
      { path: 'products/:slug', element: withSuspense(ProductDetailPage) },
      { path: 'categories', element: withSuspense(CategoriesPage) },
      { path: 'categories/:slug', element: withSuspense(CategoryDetailPage) },
      { path: 'about',   element: withSuspense(AboutPage) },
      { path: 'contact', element: withSuspense(ContactPage) },

      // Auth (guests only)
      {
        path: 'login',
        element: (
          <GuestGuard>{withSuspense(LoginPage)}</GuestGuard>
        ),
      },
      {
        path: 'register',
        element: (
          <GuestGuard>{withSuspense(RegisterPage)}</GuestGuard>
        ),
      },
      // Google OAuth callback — tidak perlu guard, halaman ini handle sendiri
      {
        path: 'auth/google/callback',
        element: withSuspense(GoogleCallbackPage),
      },

      // Protected user routes
      {
        path: 'profile',
        element: (
          <AuthGuard>{withSuspense(ProfilePage)}</AuthGuard>
        ),
      },
      {
        path: 'favorites',
        element: (
          <AuthGuard>{withSuspense(FavoritesPage)}</AuthGuard>
        ),
      },

      // 404 inside public layout
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },

  // Admin routes with AdminLayout (no public navbar/footer)
  {
    path: 'admin',
    element: (
      <AdminGuard>
        <AdminLayout />
      </AdminGuard>
    ),
    children: [
      { index: true,            element: withSuspense(DashboardPage) },
      { path: 'products',       element: withSuspense(ProductsAdminPage) },
      { path: 'products/new',   element: withSuspense(ProductsAdminPage) },
      { path: 'categories',     element: withSuspense(CategoriesAdminPage) },
      { path: 'categories/new', element: withSuspense(CategoriesAdminPage) },
      { path: 'banners',        element: withSuspense(BannersAdminPage) },
      { path: 'banners/new',    element: withSuspense(BannersAdminPage) },
      { path: 'store',          element: withSuspense(StoreAdminPage) },
      { path: 'users',          element: withSuspense(UsersAdminPage) },
      { path: 'favorites',      element: withSuspense(FavoritesAdminPage) },
      { path: 'reports',        element: withSuspense(ReportsPage) },
      { path: '*',              element: withSuspense(NotFoundPage) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
