import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, ShoppingBag, Package,
  Image as ImageIcon, Store, Users, Heart,
  Menu, X, LogOut, Home, ChevronRight,
  Bell, BarChart2,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { useAuth } from '@/contexts/AuthContext';
import { useDashboardStats } from '@/hooks/useDashboard';
import toast from 'react-hot-toast';

const sidebarLinks = [
  { to: '/admin',            icon: LayoutDashboard, label: 'Dashboard',    exact: true },
  { to: '/admin/products',   icon: ShoppingBag,     label: 'Produk' },
  { to: '/admin/categories', icon: Package,         label: 'Kategori' },
  { to: '/admin/banners',    icon: ImageIcon,       label: 'Banner' },
  { to: '/admin/store',      icon: Store,           label: 'Profil Toko' },
  { to: '/admin/users',      icon: Users,           label: 'Pengguna' },
  { to: '/admin/favorites',  icon: Heart,           label: 'Favorit' },
  { to: '/admin/reports',    icon: BarChart2,       label: 'Laporan' },
];

const PAGE_LABELS: Record<string, string> = {
  '/admin':            'Dashboard',
  '/admin/products':   'Manajemen Produk',
  '/admin/categories': 'Manajemen Kategori',
  '/admin/banners':    'Manajemen Banner',
  '/admin/store':      'Profil Toko',
  '/admin/users':      'Manajemen Pengguna',
  '/admin/favorites':  'Ringkasan Favorit',
  '/admin/reports':    'Laporan & Statistik',
};

function Breadcrumb() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);
  const crumbs: { label: string; path: string }[] = [];
  let current = '';
  for (const seg of segments) {
    current += `/${seg}`;
    const label = PAGE_LABELS[current] ?? seg.charAt(0).toUpperCase() + seg.slice(1);
    crumbs.push({ label, path: current });
  }
  if (crumbs.length <= 1) return null;
  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
      {crumbs.map((c, i) => (
        <span key={c.path} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className="w-3 h-3" />}
          <span className={i === crumbs.length - 1 ? 'text-slate-600 font-medium' : ''}>
            {c.label}
          </span>
        </span>
      ))}
    </nav>
  );
}

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Low-stock badge count
  const { data: statsData } = useDashboardStats();
  const lowStockCount = statsData?.data?.lowStockAlerts?.length ?? 0;

  const pageTitle = PAGE_LABELS[pathname] ?? 'Admin';

  const handleLogout = async () => {
    await logout();
    toast.success('Berhasil keluar');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Sidebar ──────────────────────────────────────── */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-200 z-50 flex flex-col',
          'transition-transform duration-200 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {/* Logo */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm leading-tight">Admin Panel</p>
              <p className="text-[10px] text-slate-400 leading-tight">TB Mulya Abadi</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User info */}
        <div className="px-5 py-4 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-base shadow-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-slate-800 truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = link.exact
              ? pathname === link.to
              : pathname.startsWith(link.to);

            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.exact}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800',
                )}
              >
                <Icon className="w-4.5 h-4.5 w-5 h-5 shrink-0" />
                <span className="flex-1">{link.label}</span>
                {link.to === '/admin/products' && lowStockCount > 0 && (
                  <span className="text-[10px] bg-red-500 text-white rounded-full px-1.5 py-0.5 font-bold leading-none">
                    {lowStockCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-slate-200 space-y-0.5 shrink-0">
          <NavLink
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <Home className="w-5 h-5" />
            Kembali ke Website
          </NavLink>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Keluar
          </button>
        </div>
      </aside>

      {/* ── Main area ─────────────────────────────────────── */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 flex items-center px-4 lg:px-6 gap-4 shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1 min-w-0">
            <p className="font-semibold text-slate-900 text-base leading-tight truncate">{pageTitle}</p>
            <Breadcrumb />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Notification bell */}
            <div className="relative">
              <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors" aria-label="Notifikasi">
                <Bell className="w-5 h-5" />
              </button>
              {lowStockCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </div>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="py-4 px-6 border-t border-slate-200 bg-white shrink-0">
          <p className="text-xs text-slate-400 text-center">
            © {new Date().getFullYear()} TB Mulya Abadi — Admin Panel v1.0
          </p>
        </footer>
      </div>
    </div>
  );
}
