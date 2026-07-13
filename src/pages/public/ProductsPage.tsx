import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Pagination } from '@/components/ui/Pagination';
import { Button } from '@/components/ui/Button';
import { useProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { useDebounce } from '@/hooks/useDebounce';
import { SORT_OPTIONS } from '@/constants';
import { formatCurrency } from '@/utils/format';
import type { ProductStatus, SortOrder } from '@/types';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  // State
  const [search, setSearch] = useState(searchParams.get('keyword') || '');
  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') || '');
  const [sort, setSort] = useState<SortOrder>((searchParams.get('sort') as SortOrder) || 'newest');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [status, setStatus] = useState<ProductStatus | ''>((searchParams.get('status') as ProductStatus) || '');
  const [isFeatured, setIsFeatured] = useState<boolean | undefined>(
    searchParams.get('isFeatured') === 'true' ? true : undefined,
  );
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);

  const debouncedSearch = useDebounce(search, 400);

  const { data: catData } = useCategories({ isActive: true, limit: 100 });
  const categories = catData?.data ?? [];

  const { data, isLoading } = useProducts({
    page,
    limit: 12,
    keyword: debouncedSearch || undefined,
    categoryId: categoryId || undefined,
    sort,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    status: status || undefined,
    isFeatured,
  });

  const products = data?.data ?? [];
  const meta = data?.meta;

  // Sync URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('keyword', debouncedSearch);
    if (categoryId) params.set('categoryId', categoryId);
    if (sort !== 'newest') params.set('sort', sort);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (status) params.set('status', status);
    if (isFeatured !== undefined) params.set('isFeatured', String(isFeatured));
    if (page > 1) params.set('page', String(page));
    setSearchParams(params, { replace: true });
  }, [debouncedSearch, categoryId, sort, minPrice, maxPrice, status, isFeatured, page, setSearchParams]);

  const handleReset = () => {
    setSearch('');
    setCategoryId('');
    setSort('newest');
    setMinPrice('');
    setMaxPrice('');
    setStatus('');
    setIsFeatured(undefined);
    setPage(1);
  };

  const hasActiveFilters =
    search || categoryId || sort !== 'newest' || minPrice || maxPrice || status || isFeatured !== undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Katalog Produk</h1>
        <p className="text-slate-500 mt-1">Material bangunan berkualitas tersedia untuk Anda</p>
      </div>

      {/* Search + Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Cari produk..."
            className="w-full pl-10 pr-9 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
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

        <div className="flex gap-2">
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value as SortOrder); setPage(1); }}
              className="pl-3 pr-8 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-700 bg-white focus:outline-none focus:border-primary-500 appearance-none cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          <Button
            variant={filtersOpen ? 'primary' : 'outline'}
            size="md"
            onClick={() => setFiltersOpen(!filtersOpen)}
            iconLeft={<SlidersHorizontal className="w-4 h-4" />}
          >
            Filter
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-primary-300 absolute -top-1 -right-1" />
            )}
          </Button>
        </div>
      </div>

      {/* Filter panel */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden"
          >
            <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Category filter */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Kategori</label>
                <select
                  value={categoryId}
                  onChange={(e) => { setCategoryId(e.target.value); setPage(1); }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 bg-white focus:outline-none focus:border-primary-500"
                >
                  <option value="">Semua Kategori</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Min price */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Harga Minimum</label>
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => { setMinPrice(e.target.value); setPage(1); }}
                  placeholder="Rp 0"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary-500"
                />
              </div>

              {/* Max price */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Harga Maksimum</label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => { setMaxPrice(e.target.value); setPage(1); }}
                  placeholder="Rp 9.999.999"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary-500"
                />
              </div>

              {/* Status + Featured */}
              <div className="space-y-2">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Status</label>
                  <select
                    value={status}
                    onChange={(e) => { setStatus(e.target.value as ProductStatus | ''); setPage(1); }}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:border-primary-500"
                  >
                    <option value="">Semua Status</option>
                    <option value="ACTIVE">Aktif</option>
                    <option value="OUT_OF_STOCK">Stok Habis</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured === true}
                    onChange={(e) => { setIsFeatured(e.target.checked ? true : undefined); setPage(1); }}
                    className="w-4 h-4 text-primary-600 border-slate-300 rounded"
                  />
                  <span className="text-sm text-slate-700">Hanya Produk Unggulan</span>
                </label>
              </div>

              {hasActiveFilters && (
                <div className="sm:col-span-2 lg:col-span-4 pt-2 border-t border-slate-100">
                  <Button variant="ghost" size="sm" onClick={handleReset}>
                    <X className="w-4 h-4" /> Reset Filter
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results info */}
      {meta && !isLoading && (
        <p className="text-sm text-slate-500 mb-5">
          Menampilkan <span className="font-medium text-slate-700">{products.length}</span> dari{' '}
          <span className="font-medium text-slate-700">{meta.total}</span> produk
        </p>
      )}

      {/* Product grid */}
      <ProductGrid
        products={products}
        loading={isLoading}
        skeletonCount={12}
        emptyVariant={debouncedSearch ? 'search' : 'products'}
        columns={4}
      />

      {/* Pagination */}
      {meta && meta.totalPages > 1 && (
        <div className="mt-8">
          <Pagination meta={meta} onPageChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
        </div>
      )}
    </div>
  );
}
