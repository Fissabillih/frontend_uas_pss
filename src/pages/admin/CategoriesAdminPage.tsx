import { useState } from 'react';
import { Plus, Search, X, Pencil, Trash2 } from 'lucide-react';
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '@/hooks/useCategories';
import { useDebounce } from '@/hooks/useDebounce';
import { useModal } from '@/hooks/useModal';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Pagination } from '@/components/ui/Pagination';
import { ConfirmModal, Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { formatDate } from '@/utils/format';
import { getErrorMessage } from '@/utils/error';
import { CATEGORY_ICONS } from '@/constants';
import { getCategoryImage } from '@/utils/imageMap';
import type { Category } from '@/types';
import toast from 'react-hot-toast';

const schema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter').max(100),
  description: z.string().optional(),
  isActive: z.boolean(),
  sortOrder: z.number().int().min(0),
});
type FormData = z.infer<typeof schema>;

function CategoryForm({
  category,
  onClose,
}: {
  category?: Category;
  onClose: () => void;
}) {
  const create = useCreateCategory();
  const update = useUpdateCategory();
  const isEdit = !!category;

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: category?.name ?? '',
      description: category?.description ?? '',
      isActive: category?.isActive ?? true,
      sortOrder: category?.sortOrder ?? 0,
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      if (isEdit && category) {
        await update.mutateAsync({ id: category.id, data });
      } else {
        await create.mutateAsync(data);
      }
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
      <Input label="Nama Kategori" {...register('name')} error={errors.name?.message} required />
      <Textarea label="Deskripsi" {...register('description')} error={errors.description?.message} placeholder="Deskripsi kategori..." />
      <div className="grid grid-cols-2 gap-5">
        <div>
          <label className="label">Urutan Tampil</label>
          <input type="number" {...register('sortOrder', { valueAsNumber: true })} min="0" className="input-field" />
        </div>
        <div className="flex items-end pb-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" {...register('isActive')} className="w-4 h-4 text-primary-600 rounded" />
            <span className="text-sm font-medium text-slate-700">Aktif</span>
          </label>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
        <Button type="button" variant="ghost" onClick={onClose}>Batal</Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {isEdit ? 'Simpan Perubahan' : 'Tambah Kategori'}
        </Button>
      </div>
    </form>
  );
}

export default function CategoriesAdminPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const formModal = useModal<Category | null>();
  const deleteModal = useModal<Category>();
  const deleteMutation = useDeleteCategory();

  const { data, isLoading } = useCategories({ page, limit: 15, keyword: debouncedSearch || undefined });
  const categories = data?.data ?? [];
  const meta = data?.meta;

  const handleDelete = async () => {
    if (!deleteModal.data) return;
    await deleteMutation.mutateAsync(deleteModal.data.id);
    deleteModal.close();
  };

  const columns = [
    {
      key: 'icon',
      header: 'Gambar',
      className: 'w-16',
      render: (row: Category) => {
        const catImg = getCategoryImage(row.slug);
        return catImg ? (
          <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200">
            <img src={catImg} alt={row.name} className="w-full h-full object-cover" loading="lazy" />
          </div>
        ) : (
          <span className="text-2xl">{CATEGORY_ICONS[row.slug] || '📦'}</span>
        );
      },
    },
    {
      key: 'name',
      header: 'Nama Kategori',
      render: (row: Category) => (
        <div>
          <p className="font-medium text-slate-800 text-sm">{row.name}</p>
          {row.description && <p className="text-xs text-slate-400 truncate max-w-[300px]">{row.description}</p>}
        </div>
      ),
    },
    {
      key: 'products',
      header: 'Produk',
      render: (row: Category) => (
        <span className="text-sm text-slate-600">{row.productCount ?? 0}</span>
      ),
    },
    {
      key: 'order',
      header: 'Urutan',
      render: (row: Category) => <span className="text-sm text-slate-600">{row.sortOrder}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: Category) => (
        <Badge variant={row.isActive ? 'success' : 'default'}>
          {row.isActive ? 'Aktif' : 'Non-aktif'}
        </Badge>
      ),
    },
    {
      key: 'date',
      header: 'Dibuat',
      render: (row: Category) => <span className="text-xs text-slate-500">{formatDate(row.createdAt, 'dd/MM/yyyy')}</span>,
    },
    {
      key: 'actions',
      header: 'Aksi',
      className: 'text-right',
      render: (row: Category) => (
        <div className="flex items-center justify-end gap-2">
          <button onClick={() => formModal.open(row)} className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors">
            <Pencil className="w-4 h-4" />
          </button>
          <button onClick={() => deleteModal.open(row)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Manajemen Kategori</h1>
          <p className="text-slate-500 text-sm">{meta?.total ?? 0} kategori</p>
        </div>
        <Button variant="primary" iconLeft={<Plus className="w-4 h-4" />} onClick={() => formModal.open(null)}>
          Tambah Kategori
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Cari kategori..."
            className="w-full pl-9 pr-9 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary-500"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={categories} loading={isLoading} keyExtractor={(r) => r.id} emptyMessage="Belum ada kategori" />
      </div>

      {meta && meta.totalPages > 1 && <Pagination meta={meta} onPageChange={setPage} />}

      <Modal isOpen={formModal.isOpen} onClose={formModal.close} title={formModal.data ? 'Edit Kategori' : 'Tambah Kategori'} size="md">
        <CategoryForm category={formModal.data ?? undefined} onClose={formModal.close} />
      </Modal>

      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.close}
        onConfirm={handleDelete}
        title="Hapus Kategori"
        message={`Hapus kategori "${deleteModal.data?.name}"? Produk di kategori ini tidak akan terhapus.`}
        confirmLabel="Hapus"
        loading={deleteMutation.isPending}
      />
    </div>
  );
}
