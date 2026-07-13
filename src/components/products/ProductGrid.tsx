import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import type { Product } from '@/types';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  skeletonCount?: number;
  emptyVariant?: 'products' | 'search';
  emptyTitle?: string;
  emptyDescription?: string;
  columns?: 2 | 3 | 4;
}

const colStyles = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
};

export function ProductGrid({
  products,
  loading = false,
  skeletonCount = 8,
  emptyVariant = 'products',
  emptyTitle,
  emptyDescription,
  columns = 4,
}: ProductGridProps) {
  if (loading) {
    return (
      <div className={`grid gap-5 ${colStyles[columns]}`}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        variant={emptyVariant}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className={`grid gap-5 ${colStyles[columns]}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
