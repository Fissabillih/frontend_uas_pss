import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CategoryCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { useCategories } from '@/hooks/useCategories';
import { getCategoryImage } from '@/utils/imageMap';

export default function CategoriesPage() {
  const { data, isLoading } = useCategories({ isActive: true, limit: 100 });
  const categories = data?.data ?? [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Kategori Produk</h1>
        <p className="text-slate-500 mt-1">Temukan produk berdasarkan kategori material bangunan</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {Array.from({ length: 13 }).map((_, i) => (
            <CategoryCardSkeleton key={i} />
          ))}
        </div>
      ) : categories.length === 0 ? (
        <EmptyState variant="categories" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {categories.map((cat, i) => {
            const catImage = getCategoryImage(cat.slug);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Link
                  to={`/categories/${cat.slug}`}
                  className="group block bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-primary-300 hover:shadow-md transition-all"
                >
                  {/* Category image */}
                  {catImage ? (
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={catImage}
                        alt={cat.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] bg-slate-100 flex items-center justify-center">
                      <span className="text-4xl">📦</span>
                    </div>
                  )}

                  <div className="p-4 text-center">
                    <h3 className="font-semibold text-slate-800 text-sm group-hover:text-primary-600 transition-colors mb-1">
                      {cat.name}
                    </h3>
                    {cat.description && (
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{cat.description}</p>
                    )}
                    {cat.productCount !== undefined && (
                      <p className="text-xs text-primary-500 font-medium mt-2">{cat.productCount} produk</p>
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
