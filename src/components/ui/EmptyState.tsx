import { PackageSearch, ShoppingCart, Heart, Users, Image, BarChart3 } from 'lucide-react';
import { Button } from './Button';

type EmptyVariant = 'products' | 'categories' | 'favorites' | 'users' | 'banners' | 'generic' | 'search';

interface EmptyStateProps {
  variant?: EmptyVariant;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const configs: Record<EmptyVariant, { Icon: React.ElementType; title: string; description: string }> = {
  products: {
    Icon: ShoppingCart,
    title: 'Belum ada produk',
    description: 'Produk akan ditampilkan di sini setelah ditambahkan.',
  },
  categories: {
    Icon: PackageSearch,
    title: 'Belum ada kategori',
    description: 'Kategori akan muncul di sini setelah dibuat.',
  },
  favorites: {
    Icon: Heart,
    title: 'Belum ada favorit',
    description: 'Tambahkan produk ke favorit untuk melihatnya di sini.',
  },
  users: {
    Icon: Users,
    title: 'Belum ada pengguna',
    description: 'Pengguna terdaftar akan tampil di sini.',
  },
  banners: {
    Icon: Image,
    title: 'Belum ada banner',
    description: 'Tambahkan banner untuk ditampilkan di halaman utama.',
  },
  generic: {
    Icon: PackageSearch,
    title: 'Data kosong',
    description: 'Tidak ada data yang tersedia saat ini.',
  },
  search: {
    Icon: PackageSearch,
    title: 'Tidak ada hasil',
    description: 'Coba kata kunci atau filter yang berbeda.',
  },
};

export function EmptyState({
  variant = 'generic',
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const config = configs[variant];
  const { Icon } = config;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-slate-400" />
      </div>
      <h3 className="text-base font-semibold text-slate-700 mb-1">{title || config.title}</h3>
      <p className="text-sm text-slate-500 max-w-xs">{description || config.description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary" size="sm" className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
