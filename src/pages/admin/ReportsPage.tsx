import { BarChart2, ShoppingBag, Users, Package, Heart, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDashboardStats } from '@/hooks/useDashboard';
import { StatCardSkeleton } from '@/components/ui/Skeleton';
import { formatCurrency } from '@/utils/format';
import { getProductImage } from '@/utils/imageMap';
import { cn } from '@/utils/cn';
import { PRODUCT_STATUS_COLORS, PRODUCT_STATUS_LABELS } from '@/constants';

interface MetricRowProps {
  label: string;
  value: number | string;
  total?: number;
  color?: string;
}

function MetricRow({ label, value, total, color = 'bg-primary-500' }: MetricRowProps) {
  const pct = total ? Math.round((Number(value) / total) * 100) : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-600">{label}</span>
        <span className="font-semibold text-slate-800">{value}{total ? ` (${pct}%)` : ''}</span>
      </div>
      {total !== undefined && (
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={cn('h-full rounded-full transition-all duration-500', color)}
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
    </div>
  );
}

export default function ReportsPage() {
  const { data, isLoading } = useDashboardStats();
  const stats = data?.data;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
          <BarChart2 className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Laporan & Statistik</h1>
          <p className="text-slate-500 text-sm">Ringkasan performa TB Mulya Abadi</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)}
        </div>
      ) : !stats ? (
        <div className="text-center py-16 text-slate-400">Gagal memuat data</div>
      ) : (
        <>
          {/* KPI Cards */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
          >
            {[
              {
                label: 'Total Produk',
                value: stats.products.total,
                sub: `${stats.products.active} aktif`,
                icon: ShoppingBag,
                bg: 'bg-primary-100',
                text: 'text-primary-600',
                trend: stats.products.active > stats.products.inactive ? 'up' : 'down',
              },
              {
                label: 'Total Pengguna',
                value: stats.users.total,
                sub: `${stats.users.customers} pelanggan`,
                icon: Users,
                bg: 'bg-blue-100',
                text: 'text-blue-600',
                trend: 'up',
              },
              {
                label: 'Total Kategori',
                value: stats.categories.total,
                sub: 'Kategori aktif',
                icon: Package,
                bg: 'bg-green-100',
                text: 'text-green-600',
                trend: 'neutral',
              },
              {
                label: 'Stok Rendah',
                value: stats.lowStockAlerts.length,
                sub: 'Perlu perhatian',
                icon: AlertTriangle,
                bg: 'bg-red-100',
                text: 'text-red-500',
                trend: stats.lowStockAlerts.length > 0 ? 'down' : 'up',
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div key={i} className="bg-white rounded-xl border border-slate-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <p className="text-sm font-medium text-slate-500">{card.label}</p>
                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', card.bg)}>
                      <Icon className={cn('w-5 h-5', card.text)} />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-slate-900 mb-1">{card.value}</p>
                  <div className="flex items-center gap-1.5">
                    {card.trend === 'up' && <TrendingUp className="w-3.5 h-3.5 text-green-500" />}
                    {card.trend === 'down' && <TrendingDown className="w-3.5 h-3.5 text-red-400" />}
                    <p className="text-xs text-slate-400">{card.sub}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Product status breakdown */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-800 mb-5 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-primary-600" />
                Distribusi Status Produk
              </h3>
              <div className="space-y-4">
                <MetricRow
                  label="Produk Aktif"
                  value={stats.products.active}
                  total={stats.products.total}
                  color="bg-green-500"
                />
                <MetricRow
                  label="Produk Non-aktif"
                  value={stats.products.inactive}
                  total={stats.products.total}
                  color="bg-slate-400"
                />
                <MetricRow
                  label="Stok Habis"
                  value={stats.products.outOfStock}
                  total={stats.products.total}
                  color="bg-red-400"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-800 mb-5 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                Distribusi Pengguna
              </h3>
              <div className="space-y-4">
                <MetricRow
                  label="Pelanggan"
                  value={stats.users.customers}
                  total={stats.users.total}
                  color="bg-blue-500"
                />
                <MetricRow
                  label="Administrator"
                  value={stats.users.admins}
                  total={stats.users.total}
                  color="bg-primary-500"
                />
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">{stats.banners.total}</p>
                  <p className="text-xs text-slate-500 mt-1">Total Banner</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">{stats.categories.total}</p>
                  <p className="text-xs text-slate-500 mt-1">Total Kategori</p>
                </div>
              </div>
            </div>
          </div>

          {/* Featured products table */}
          {stats.recentFeaturedProducts.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
                <h3 className="font-semibold text-slate-800 text-sm">Produk Unggulan Aktif</h3>
                <span className="text-xs text-slate-400">{stats.recentFeaturedProducts.length} produk</span>
              </div>
              <div className="divide-y divide-slate-100">
                {stats.recentFeaturedProducts.map((p) => {
                  const imgSrc = getProductImage(p.id, p.imageUrl);
                  return (
                    <div key={p.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50 transition-colors">
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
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
                        <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', PRODUCT_STATUS_COLORS[p.status])}>
                          {PRODUCT_STATUS_LABELS[p.status]}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-slate-800">{formatCurrency(p.price)}</p>
                        <p className={cn('text-xs', p.stock <= 10 ? 'text-red-500 font-medium' : 'text-slate-400')}>
                          Stok: {p.stock}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Low stock alert table */}
          {stats.lowStockAlerts.length > 0 && (
            <div className="bg-white rounded-xl border border-red-200 overflow-hidden">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-red-100 bg-red-50">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <h3 className="font-semibold text-red-700 text-sm">
                  Produk Stok Rendah ({stats.lowStockAlerts.length})
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                {stats.lowStockAlerts.map((p) => (
                  <div key={p.id} className="flex items-center justify-between px-6 py-3 hover:bg-slate-50 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-slate-700">{p.name}</p>
                      <p className="text-xs text-slate-400">{p.category}</p>
                    </div>
                    <span className={cn(
                      'text-xs font-bold px-2.5 py-1 rounded-full',
                      p.stock === 0 ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-700',
                    )}>
                      {p.stock === 0 ? 'Habis' : `${p.stock} unit`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
