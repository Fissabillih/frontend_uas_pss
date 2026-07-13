import { useState } from 'react';
import { Plus, Search, X, Pencil, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useProducts, useDeleteProduct } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { useDebounce } from '@/hooks/useDebounce';
import { useModal } from '@/hooks/useModal';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Pagination } from '@/components/ui/Pagination';
import { ConfirmModal } from '@/components/ui/Modal';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { formatCurrency, formatDate } from '@/utils/format';
import { PRODUCT_STATUS_COLORS, PRODUCT_STATUS_LABELS } from '@/constants';
import { cn } from '@/utils/cn';
import ProductFormModal from './components/ProductFormModal';
import type { Product } from '@/types';
import { getProductImage } from '@/utils/imageMap';

export default function ProductsAdminPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  const formModal = useModal<Product | null>();
  const deleteModal = useModal<Product>();

  const { data, isLoading } = useProducts({
    page, limit: 15,
    keyword: debouncedSearch || undefined,
    categoryId: categoryId || undefined,
  });
  const products = data?.data ?? [];
  const meta = data?.meta;

  const { data: catData } = useCategories({ isActive: true, limit: 100 });
  const categories = catData?.data ?? [];

  const deleteMutation = useDeleteProduct();

  const handleDelete = async () => {
    if (!deleteModal.data) return;
    await deleteMutation.mutateAsync(deleteModal.data.id);
    deleteModal.close();
  };

  const columns = [
    {
      key: 'product',
      header: 'Produk',
      render: (row: Product) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-200">
            <ImagePlaceholder
              src={getProductImage(row.slug, row.imageUrl)}
              alt={row.name}
              aspectRatio="square"
              placeholderText=""
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-800 truncate max-w-[200px]">{row.name}</p>
            <p className="text-xs text-slate-400">{row.category?.name}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Harga',
      render: (row: Product) => (
        <span className="text-sm font-semibold text-slate-800">{formatCurrency(row.price)}</span>
      ),
    },
    {
      key: 'stock',
      header: 'Stok',
      render: (row: Product) => (
        <span className={cn('text-sm font-medium', row.stock <= 10 ? 'text-red-600' : 'text-slate-700')}>
          {row.stock}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: Product) => (
        <span className={cn('badge', PRODUCT_STATUS_COLORS[row.status])}>
          {PRODUCT_STATUS_LABELS[row.status]}
        </span>
      ),
    },
    {
      key: 'featured',
      header: 'Unggulan',
      render: (row: Product) => (
        <Badge variant={row.isFeatured ? 'warning' : 'default'}>
          {row.isFeatured ? 'Ya' : 'Tidak'}
        </Badge>
      ),
    },
    {
      key: 'date',
      header: 'Ditambahkan',
      render: (row: Product) => (
        <span className="text-xs text-slate-500">{formatDate(row.createdAt, 'dd/MM/yyyy')}</span>
      ),
    },
    {
      key: 'actions',
      header: 'Aksi',
      className: 'text-right',
      render: (row: Product) => (
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => formModal.open(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            aria-label="Edit"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => deleteModal.open(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            aria-label="Hapus"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Manajemen Produk</h1>
          <p className="text-slate-500 text-sm">{meta?.total ?? 0} produk terdaftar</p>
        </div>
        <Button
          variant="primary"
          iconLeft={<Plus className="w-4 h-4" />}
          onClick={() => formModal.open(null)}
        >
          Tambah Produk
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Cari produk..."
            className="w-full pl-9 pr-9 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary-500"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <select
          value={categoryId}
          onChange={(e) => { setCategoryId(e.target.value); setPage(1); }}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 bg-white focus:outline-none focus:border-primary-500 min-w-[160px]"
        >
          <option value="">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <Table
          columns={columns}
          data={products}
          loading={isLoading}
          keyExtractor={(row) => row.id}
          emptyMessage="Belum ada produk"
        />
      </div>

      {/* Pagination */}
      {meta && meta.totalPages > 1 && (
        <Pagination meta={meta} onPageChange={setPage} />
      )}

      {/* Form Modal */}
      <ProductFormModal
        isOpen={formModal.isOpen}
        onClose={formModal.close}
        product={formModal.data ?? undefined}
        categories={categories}
      />

      {/* Confirm Delete */}
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.close}
        onConfirm={handleDelete}
        title="Hapus Produk"
        message={`Apakah Anda yakin ingin menghapus "${deleteModal.data?.name}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel="Hapus"
        loading={deleteMutation.isPending}
      />
    </div>
  );
}
