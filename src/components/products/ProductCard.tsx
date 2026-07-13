import { Heart, Eye, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { formatCurrency } from '@/utils/format';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Badge } from '@/components/ui/Badge';
import { useToggleFavorite } from '@/hooks/useFavorites';
import { useAuth } from '@/contexts/AuthContext';
import type { Product } from '@/types';
import { getProductImage } from '@/utils/imageMap';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { isAuthenticated } = useAuth();
  const toggleFav = useToggleFavorite();

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }
    toggleFav.mutate(product.id);
  };

  const isOutOfStock = product.status === 'OUT_OF_STOCK' || product.stock === 0;

  // Priority: remote URL → local match → placeholder
  const imageSrc = getProductImage(product.slug, product.imageUrl);

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15 }}
      className={cn('bg-white rounded-xl border border-slate-200 overflow-hidden group', className)}
    >
      <Link to={`/products/${product.slug}`} className="block">
        <div className="relative">
          <ImagePlaceholder
            src={imageSrc}
            alt={product.name}
            aspectRatio="product"
            placeholderText="Foto Produk"
          />
          {product.isFeatured && (
            <div className="absolute top-2 left-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-500 text-white text-xs font-semibold rounded-full">
                <Star className="w-3 h-3 fill-current" />
                Unggulan
              </span>
            </div>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-slate-700 text-sm font-semibold px-3 py-1 rounded-full">
                Stok Habis
              </span>
            </div>
          )}
          <button
            onClick={handleFavorite}
            disabled={toggleFav.isPending}
            className={cn(
              'absolute top-2 right-2 p-2 rounded-full bg-white/90 shadow-sm transition-all duration-150',
              'hover:scale-110 active:scale-95',
              product.isFavorited ? 'text-red-500' : 'text-slate-400 hover:text-red-400',
            )}
            aria-label={product.isFavorited ? 'Hapus dari favorit' : 'Tambah ke favorit'}
          >
            <Heart className={cn('w-4 h-4', product.isFavorited && 'fill-current')} />
          </button>
        </div>

        <div className="p-4">
          {product.category && (
            <Badge variant="primary" className="mb-2">
              {product.category.name}
            </Badge>
          )}
          <h3 className="text-sm font-semibold text-slate-800 leading-snug mb-1 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-lg font-bold text-primary-600 mb-2">
            {formatCurrency(product.price)}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className={cn('font-medium', product.stock <= 10 ? 'text-red-500' : 'text-slate-500')}>
              Stok: {product.stock.toLocaleString('id-ID')}
            </span>
            {product.viewCount > 0 && (
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {product.viewCount.toLocaleString('id-ID')}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
