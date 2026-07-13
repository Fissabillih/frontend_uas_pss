import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ArrowLeft, Package, Weight, Tag, Eye, Star, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useProductBySlug, useProducts } from '@/hooks/useProducts';
import { useToggleFavorite } from '@/hooks/useFavorites';
import { useAuth } from '@/contexts/AuthContext';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { getProductImage } from '@/utils/imageMap';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency, formatWeight, formatDate } from '@/utils/format';
import { PRODUCT_STATUS_LABELS, PRODUCT_STATUS_COLORS } from '@/constants';
import { cn } from '@/utils/cn';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const toggleFav = useToggleFavorite();

  const { data, isLoading, isError } = useProductBySlug(slug ?? '');
  const product = data?.data;

  // Related products
  const { data: relatedData } = useProducts({
    categoryId: product?.categoryId,
    limit: 4,
  });
  const related = (relatedData?.data ?? []).filter((p) => p.id !== product?.id).slice(0, 4);

  const handleFavorite = () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    if (product) toggleFav.mutate(product.id);
  };

  if (isError) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-800 mb-2">Produk tidak ditemukan</h2>
        <p className="text-slate-500 mb-6">Produk yang Anda cari mungkin sudah dihapus atau tidak tersedia.</p>
        <Button onClick={() => navigate('/products')} variant="primary">
          Kembali ke Katalog
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6 text-sm font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali
      </button>

      {isLoading ? (
        <div className="grid lg:grid-cols-2 gap-10">
          <Skeleton className="aspect-square rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-20 w-full" />
          </div>
        </div>
      ) : product ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-10"
        >
          {/* Image */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <ImagePlaceholder
                src={getProductImage(product.slug, product.imageUrl)}
                alt={product.name}
                aspectRatio="square"
                placeholderText="Foto Produk"
              />
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {product.category && (
                <Link to={`/categories/${product.category.slug}`}>
                  <Badge variant="primary">{product.category.name}</Badge>
                </Link>
              )}
              {product.isFeatured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                  <Star className="w-3 h-3 fill-current" />
                  Unggulan
                </span>
              )}
              <span className={cn('badge', PRODUCT_STATUS_COLORS[product.status])}>
                {PRODUCT_STATUS_LABELS[product.status]}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 leading-tight">
              {product.name}
            </h1>

            <p className="text-3xl font-bold text-primary-600 mb-5">
              {formatCurrency(product.price)}
            </p>

            {product.description && (
              <p className="text-slate-600 leading-relaxed mb-6 text-sm">
                {product.description}
              </p>
            )}

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-slate-50 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                  <Package className="w-3.5 h-3.5" /> Stok
                </div>
                <p className={cn('font-bold text-sm', product.stock <= 10 ? 'text-red-600' : 'text-slate-800')}>
                  {product.stock <= 0 ? 'Habis' : `${product.stock.toLocaleString('id-ID')} unit`}
                </p>
              </div>
              {product.weight && (
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                    <Weight className="w-3.5 h-3.5" /> Berat
                  </div>
                  <p className="font-bold text-sm text-slate-800">{formatWeight(product.weight)}</p>
                </div>
              )}
              {product.viewCount > 0 && (
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                    <Eye className="w-3.5 h-3.5" /> Dilihat
                  </div>
                  <p className="font-bold text-sm text-slate-800">{product.viewCount.toLocaleString('id-ID')} kali</p>
                </div>
              )}
              <div className="bg-slate-50 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                  <Tag className="w-3.5 h-3.5" /> Ditambahkan
                </div>
                <p className="font-bold text-sm text-slate-800">{formatDate(product.createdAt)}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={handleFavorite}
                variant={product.isFavorited ? 'danger' : 'outline'}
                size="lg"
                loading={toggleFav.isPending}
                iconLeft={<Heart className={cn('w-5 h-5', product.isFavorited && 'fill-current')} />}
              >
                {product.isFavorited ? 'Hapus dari Favorit' : 'Tambah ke Favorit'}
              </Button>
              <Button
                onClick={() => navigate('/contact')}
                variant="secondary"
                size="lg"
              >
                Tanya Harga
              </Button>
            </div>

            {product.stock <= 10 && product.stock > 0 && (
              <p className="mt-3 text-xs text-red-500 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                Stok tersisa sedikit!
              </p>
            )}
          </div>
        </motion.div>
      ) : null}

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Produk Serupa</h2>
          <ProductGrid products={related} columns={4} />
        </div>
      )}
    </div>
  );
}
