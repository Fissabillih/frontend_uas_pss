import { useState } from 'react';
import { Heart } from 'lucide-react';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Pagination } from '@/components/ui/Pagination';
import { useFavorites } from '@/hooks/useFavorites';
import type { Product } from '@/types';

export default function FavoritesPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useFavorites({ page, limit: 12 });

  // The API returns favorite objects with nested product. Map to Product[] for ProductGrid.
  const favorites = data?.data ?? [];
  const products: Product[] = favorites.map((f) => ({
    ...f.product,
    isFavorited: true,
  }));
  const meta = data?.meta;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
          <Heart className="w-5 h-5 text-red-500 fill-current" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Produk Favorit</h1>
          {meta && (
            <p className="text-slate-500 text-sm">{meta.total} produk tersimpan</p>
          )}
        </div>
      </div>

      <ProductGrid
        products={products}
        loading={isLoading}
        skeletonCount={12}
        emptyVariant="products"
        emptyTitle="Belum ada produk favorit"
        emptyDescription="Tambahkan produk ke favorit dengan menekan ikon hati pada produk."
        columns={4}
      />

      {meta && meta.totalPages > 1 && (
        <div className="mt-8">
          <Pagination
            meta={meta}
            onPageChange={(p) => {
              setPage(p);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>
      )}
    </div>
  );
}
