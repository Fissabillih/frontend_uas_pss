import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useCategoryBySlug } from '@/hooks/useCategories';
import { useProducts } from '@/hooks/useProducts';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Pagination } from '@/components/ui/Pagination';
import { CATEGORY_ICONS } from '@/constants';

export default function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);

  const { data: catData, isLoading: catLoading } = useCategoryBySlug(slug ?? '');
  const category = catData?.data;

  const { data: productsData, isLoading: productsLoading } = useProducts({
    categoryId: category?.id,
    page,
    limit: 12,
  });
  const products = productsData?.data ?? [];
  const meta = productsData?.meta;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6 text-sm font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali
      </button>

      {catLoading ? (
        <div className="mb-8">
          <div className="h-8 bg-slate-200 rounded w-40 animate-pulse mb-2" />
          <div className="h-4 bg-slate-200 rounded w-64 animate-pulse" />
        </div>
      ) : category ? (
        <div className="mb-8 flex items-center gap-4">
          <div className="text-5xl">{CATEGORY_ICONS[category.slug] || '📦'}</div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{category.name}</h1>
            {category.description && (
              <p className="text-slate-500 mt-1 text-sm">{category.description}</p>
            )}
            {meta && (
              <p className="text-xs text-primary-600 font-medium mt-1">{meta.total} produk</p>
            )}
          </div>
        </div>
      ) : null}

      <ProductGrid
        products={products}
        loading={productsLoading || catLoading}
        skeletonCount={12}
        columns={4}
        emptyVariant="products"
        emptyTitle="Belum ada produk dalam kategori ini"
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
