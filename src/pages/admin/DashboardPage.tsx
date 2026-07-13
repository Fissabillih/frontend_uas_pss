import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  ShoppingBag, Package, Users, Image as ImageIcon,
  AlertTriangle, TrendingUp, LayoutDashboard,
  Clock, MapPin, Store, BarChart2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useDashboardStats } from '@/hooks/useDashboard';
import { useStoreProfile } from '@/hooks/useStore';
import { StatCardSkeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/utils/format';
import { PRODUCT_STATUS_COLORS, PRODUCT_STATUS_LABELS } from '@/constants';
import { getProductImage } from '@/utils/imageMap';
import { cn } from '@/utils/cn';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: React.ElementType;
  color: string;
  to?: string;
}

function StatCard({ title, value, subtitle, icon: Icon, color, to }: StatCardProps) {
  const content = (
    <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">{title}</p>
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', color)}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <p className="text-3xl font-bold text-slate-900">{value}</p>
      {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
    </div>
  );
  if (to) return <Link to={to}>{content}</Link>;
  return content;
}

function LiveClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const hh = String(time.getHours()).padStart(2, '0');
  const mm = String(time.getMinutes()).padStart(2, '0');
  const ss = String(time.getSeconds()).padStart(2, '0');

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
        <Clock className="w-5 h-5 text-slate-600" />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900 font-mono leading-none">
          {hh}:{mm}<span className="text-slate-400 text-lg">:{ss}</span>
        </p>
        <p className="text-xs text-slate-500 mt-0.5">
          {days[time.getDay()]}, {formatDate(time, 'dd MMMM yyyy')} WIB
        </p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data, isLoading } = useDashboardStats();
  const { data: storeData } = useStoreProfile();
  const stats = data?.data;
  const store = storeData?.data;

  return (
    <div className="space-y-7">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
            <LayoutDashboard className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-slate-500 text-sm">Selamat datang di panel admin TB Mulya Abadi</p>
          </div>
        </div>
        <LiveClock />
      </div>

      {/* Store info banner */}
      {store && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-5 text-white flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
            <Store className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-lg leading-tight">{store.name}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
              <span className="flex items-center gap-1 text-primary-100 text-xs">
                <MapPin className="w-3 h-3" /> {store.city}, {store.province}
              </span>
              <span className="flex items-center gap-1 text-primary-100 text-xs">
                <Clock className="w-3 h-3" /> {store.openMonFri} WIB
              </span>
            </div>
          </div>
          <Link
            to="/admin/store"
            className="shrink-0 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold transition-colors"
          >
            Edit Profil
          </Link>
        </motion.div>
      )}

      {/* Stats cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => <StatCardSkeleton key={i} />)}
        </div>
      ) : stats ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
        >
          <StatCard title="Total Produk" value={stats.products.total}
            subtitle={`${stats.products.active} aktif · ${stats.products.outOfStock} habis`}
            icon={ShoppingBag} color="bg-primary-100 text-primary-600" to="/admin/products" />
          <StatCard title="Kategori" value={stats.categories.total}
            subtitle="Kategori aktif"
            icon={Package} color="bg-green-100 text-green-600" to="/admin/categories" />
          <StatCard title="Total Pengguna" value={stats.users.total}
            subtitle={`${stats.users.admins} admin · ${stats.users.customers} pelanggan`}
            icon={Users} color="bg-blue-100 text-blue-600" to="/admin/users" />
          <StatCard title="Banner Aktif" value={stats.banners.total}
            subtitle="Banner halaman utama"
            icon={ImageIcon} color="bg-amber-100 text-amber-600" to="/admin/banners" />
          <StatCard title="Produk Aktif" value={stats.products.active}
            icon={TrendingUp} color="bg-emerald-100 text-emerald-600" />
          <StatCard title="Produk Non-aktif" value={stats.products.inactive}
            icon={ShoppingBag} color="bg-slate-100 text-slate-600" />
          <StatCard title="Stok Habis" value={stats.products.outOfStock}
            icon={AlertTriangle} color="bg-red-100 text-red-500" />
          <StatCard title="Pelanggan" value={stats.users.customers}
            icon={Users} color="bg-purple-100 text-purple-600" />
        </motion.div>
      ) : null}

      {/* Content grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Low stock alerts */}
        {stats && stats.lowStockAlerts.length > 0 && (
          <div className="bg-white rounded-xl border border-red-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-red-100 bg-red-50">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <h3 className="font-semibold text-red-700 text-sm">Stok Rendah</h3>
              </div>
              <span className="text-xs bg-red-200 text-red-700 px-2 py-0.5 rounded-full font-bold">
                {stats.lowStockAlerts.length}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {stats.lowStockAlerts.map((p) => (
                <Link
                  key={p.id}
                  to="/admin/products"
                  className="flex items-center justify-between px-5 py-3 hover:bg-slate-50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-700 truncate">{p.name}</p>
                    <p className="text-xs text-slate-400">{p.category}</p>
                  </div>
                  <span className={cn('text-xs font-bold px-2 py-0.5 rounded-full ml-3 shrink-0',
                    p.stock === 0 ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-700'
                  )}>
                    {p.stock === 0 ? 'Habis' : `${p.stock} unit`}
                  </span>
                </Link>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-slate-100">
              <Link to="/admin/products" className="text-xs text-primary-600 hover:underline font-medium">
                Kelola semua produk →
              </Link>
            </div>
          </div>
        )}

        {/* Newest products */}
        {stats && stats.newestProducts.length > 0 && (
          <div className={cn('bg-white rounded-xl border border-slate-200 overflow-hidden', stats.lowStockAlerts.length > 0 ? 'lg:col-span-2' : 'lg:col-span-3')}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <h3 className="font-semibold text-slate-800 text-sm">Produk Terbaru</h3>
              <Link to="/admin/products" className="text-xs text-primary-600 hover:underline">Lihat semua</Link>
            </div>
            <div className="divide-y divide-slate-100">
              {stats.newestProducts.map((p) => {
                const imgSrc = getProductImage(p.id, p.imageUrl);
                return (
                  <div key={p.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                      {imgSrc ? (
                        <img src={imgSrc} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ShoppingBag className="w-4 h-4 text-slate-300" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate">{p.name}</p>
                      <p className="text-xs text-slate-400">{formatDate(p.createdAt)}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold text-slate-800">{formatCurrency(p.price)}</p>
                      <span className={cn('text-xs px-1.5 py-0.5 rounded-full font-medium', PRODUCT_STATUS_COLORS[p.status])}>
                        {PRODUCT_STATUS_LABELS[p.status]}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="font-semibold text-slate-800 mb-4">Aksi Cepat</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
          {[
            { to: '/admin/products',   icon: ShoppingBag, label: 'Kelola Produk',   color: 'bg-primary-50 text-primary-700 hover:bg-primary-100 border-primary-200' },
            { to: '/admin/categories', icon: Package,     label: 'Kelola Kategori', color: 'bg-green-50 text-green-700 hover:bg-green-100 border-green-200'       },
            { to: '/admin/banners',    icon: ImageIcon,   label: 'Kelola Banner',   color: 'bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-200'         },
            { to: '/admin/users',      icon: Users,       label: 'Kelola Pengguna', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200'             },
            { to: '/admin/reports',    icon: BarChart2,   label: 'Lihat Laporan',   color: 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'         },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.to}
                to={action.to}
                className={cn(
                  'flex flex-col items-center gap-2.5 p-5 rounded-xl border transition-all text-center',
                  action.color,
                )}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-semibold leading-tight">{action.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
