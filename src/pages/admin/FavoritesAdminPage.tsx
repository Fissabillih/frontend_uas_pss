import { useState } from 'react';
import { Heart, TrendingUp, Search, X } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { useDebounce } from '@/hooks/useDebounce';
import { Pagination } from '@/components/ui/Pagination';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency } from '@/utils/format';
import { getProductImage } from '@/utils/imageMap';
import { PRODUCT_STATUS_COLORS, PRODUCT_STATUS_LABELS } from '@/constants';
import { cn } from '@/utils/cn';

export default function FavoritesAdminPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  // Show all products sorted by view count (proxy for popularity)
  const { data, isLoading } = useProducts({
    page,
    limit: 20,
    keyword: debouncedSearch || undefined,
    sort: 'newest',
  });

  const products = data?.data ?? [];
  const meta = data?.meta;

  // Sort by viewCount descending client-side
  const sorted = [...products].sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
          <Heart className="w-5 h-5 text-red-500 fill-current" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Ringkasan Favorit</h1>
          <p className="text-slate-500 text-sm">Produk paling populer berdasarkan jumlah tayangan</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-slate-500">Total Produk</p>
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-primary-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">{meta?.total ?? '—'}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-slate-500">Total Tayangan</p>
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-blue-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {products.reduce((acc, p) => acc + (p.viewCount ?? 0), 0).toLocaleString('id-ID')}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-slate-500">Produk Paling Populer</p>
            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-amber-600" />
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-800 leading-snug truncate">
            {sorted[0]?.name ?? '—'}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Cari produk..."
            className="w-full pl-9 pr-9 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary-500"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Product popularity list */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-200 bg-slate-50">
          <TrendingUp className="w-4 h-4 text-slate-500" />
          <h2 className="font-semibold text-slate-700 text-sm">Produk Populer (berdasarkan views)</h2>
        </div>

        {isLoading ? (
          <div className="divide-y divide-slate-100">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-3.5">
                <Skeleton className="w-6 h-4" />
                <Skeleton className="w-10 h-10 rounded-lg shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">
            <Heart className="w-8 h-8 mx-auto mb-3 text-slate-200" />
            <p>Belum ada data produk</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {sorted.map((product, index) => {
              const imgSrc = getProductImage(product.slug, product.imageUrl);
              return (
                <div
                  key={product.id}
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors"
                >
                  {/* Rank */}
                  <span className={cn(
                    'text-sm font-bold w-6 text-center shrink-0',
                    index === 0 ? 'text-amber-500' : index === 1 ? 'text-slate-400' : index === 2 ? 'text-orange-400' : 'text-slate-300',
                  )}>
                    {index + 1}
                  </span>

                  {/* Image */}
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
                    {imgSrc ? (
                      <img src={imgSrc} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300 text-xs">?</div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700 truncate">{product.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-slate-400">{product.category?.name}</p>
                      <span className={cn('text-xs font-medium px-1.5 py-0.5 rounded-full', PRODUCT_STATUS_COLORS[product.status])}>
                        {PRODUCT_STATUS_LABELS[product.status]}
                      </span>
                    </div>
                  </div>

                  {/* Price & views */}
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-slate-800">{formatCurrency(product.price)}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {(product.viewCount ?? 0).toLocaleString('id-ID')} views
                    </p>
                  </div>

                  {/* Featured badge */}
                  {product.isFeatured && (
                    <Badge variant="warning" className="shrink-0">Unggulan</Badge>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pagination */}
      {meta && meta.totalPages > 1 && (
        <Pagination
          meta={meta}
          onPageChange={(p) => {
            setPage(p);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </div>
  );
}
