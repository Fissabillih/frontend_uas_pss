import { useState, useEffect, useRef } from 'react';
import { Plus, Pencil, Trash2, Upload, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useBanners, useCreateBanner, useUpdateBanner, useDeleteBanner } from '@/hooks/useBanners';
import { useModal } from '@/hooks/useModal';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Pagination } from '@/components/ui/Pagination';
import { Modal, ConfirmModal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { formatDate } from '@/utils/format';
import { getErrorMessage } from '@/utils/error';
import type { Banner } from '@/types';
import toast from 'react-hot-toast';

const schema = z.object({
  title: z.string().min(2, 'Judul minimal 2 karakter').max(200),
  subtitle: z.string().optional(),
  imageUrl: z.string().url('URL gambar tidak valid').or(z.literal('')).optional(),
  linkUrl: z.string().url('URL link tidak valid').or(z.literal('')).optional(),
  isActive: z.boolean(),
  sortOrder: z.number().int().min(0),
});
type FormData = z.infer<typeof schema>;

function BannerForm({ banner, onClose }: { banner?: Banner; onClose: () => void }) {
  const create = useCreateBanner();
  const update = useUpdateBanner();
  const isEdit = !!banner;
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: banner?.title ?? '',
      subtitle: banner?.subtitle ?? '',
      imageUrl: banner?.imageUrl ?? '',
      linkUrl: banner?.linkUrl ?? '',
      isActive: banner?.isActive ?? true,
      sortOrder: banner?.sortOrder ?? 0,
    },
  });

  useEffect(() => {
    setImagePreview(banner?.imageUrl ?? null);
    setImageFile(null);
  }, [banner]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data: FormData) => {
    try {
      const payload = {
        title: data.title,
        subtitle: data.subtitle || undefined,
        imageUrl: imageFile ? '' : (data.imageUrl || banner?.imageUrl || ''),
        linkUrl: data.linkUrl || undefined,
        isActive: data.isActive,
        sortOrder: data.sortOrder,
      };
      if (isEdit && banner) {
        await update.mutateAsync({ id: banner.id, data: payload, image: imageFile ?? undefined });
      } else {
        await create.mutateAsync({ data: payload, image: imageFile ?? undefined });
      }
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
      <div>
        <label className="label">Foto Banner</label>
        <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 cursor-pointer hover:border-primary-400 transition-colors" onClick={() => fileRef.current?.click()}>
          {imagePreview ? (
            <div className="relative">
              <img src={imagePreview} alt="Preview" className="h-32 w-full object-cover rounded-lg" />
              <button type="button" onClick={(e) => { e.stopPropagation(); setImageFile(null); setImagePreview(null); }} className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center">
                <X className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <div className="text-center py-4">
              <Upload className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-500">Klik untuk upload gambar</p>
              <p className="text-xs text-slate-400 mt-1">Atau isi URL di bawah</p>
            </div>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
      </div>

      {!imageFile && (
        <Input label="URL Gambar (opsional)" {...register('imageUrl')} error={errors.imageUrl?.message} placeholder="https://..." />
      )}

      <Input label="Judul Banner" {...register('title')} error={errors.title?.message} required />
      <Input label="Subjudul" {...register('subtitle')} error={errors.subtitle?.message} placeholder="Opsional" />
      <Input label="URL Tautan" {...register('linkUrl')} error={errors.linkUrl?.message} placeholder="/products atau https://..." />

      <div className="grid grid-cols-2 gap-5">
        <div>
          <label className="label">Urutan</label>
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
          {isEdit ? 'Simpan Perubahan' : 'Tambah Banner'}
        </Button>
      </div>
    </form>
  );
}

export default function BannersAdminPage() {
  const [page, setPage] = useState(1);
  const formModal = useModal<Banner | null>();
  const deleteModal = useModal<Banner>();
  const deleteMutation = useDeleteBanner();

  const { data, isLoading } = useBanners({ page, limit: 10 });
  const banners = data?.data ?? [];
  const meta = data?.meta;

  const handleDelete = async () => {
    if (!deleteModal.data) return;
    await deleteMutation.mutateAsync(deleteModal.data.id);
    deleteModal.close();
  };

  const columns = [
    {
      key: 'image',
      header: 'Gambar',
      className: 'w-24',
      render: (row: Banner) => (
        <div className="w-16 h-10 rounded overflow-hidden border border-slate-200">
          <ImagePlaceholder src={row.imageUrl} alt={row.title} aspectRatio="video" placeholderText="" />
        </div>
      ),
    },
    {
      key: 'title',
      header: 'Judul',
      render: (row: Banner) => (
        <div>
          <p className="font-medium text-slate-800 text-sm">{row.title}</p>
          {row.subtitle && <p className="text-xs text-slate-400 truncate max-w-[250px]">{row.subtitle}</p>}
        </div>
      ),
    },
    {
      key: 'order',
      header: 'Urutan',
      render: (row: Banner) => <span className="text-sm text-slate-600">{row.sortOrder}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: Banner) => (
        <Badge variant={row.isActive ? 'success' : 'default'}>{row.isActive ? 'Aktif' : 'Non-aktif'}</Badge>
      ),
    },
    {
      key: 'date',
      header: 'Dibuat',
      render: (row: Banner) => <span className="text-xs text-slate-500">{formatDate(row.createdAt, 'dd/MM/yyyy')}</span>,
    },
    {
      key: 'actions',
      header: 'Aksi',
      className: 'text-right',
      render: (row: Banner) => (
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
          <h1 className="text-xl font-bold text-slate-900">Manajemen Banner</h1>
          <p className="text-slate-500 text-sm">{meta?.total ?? 0} banner</p>
        </div>
        <Button variant="primary" iconLeft={<Plus className="w-4 h-4" />} onClick={() => formModal.open(null)}>
          Tambah Banner
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={banners} loading={isLoading} keyExtractor={(r) => r.id} emptyMessage="Belum ada banner" />
      </div>

      {meta && meta.totalPages > 1 && <Pagination meta={meta} onPageChange={setPage} />}

      <Modal isOpen={formModal.isOpen} onClose={formModal.close} title={formModal.data ? 'Edit Banner' : 'Tambah Banner'} size="lg">
        <BannerForm banner={formModal.data ?? undefined} onClose={formModal.close} />
      </Modal>

      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.close}
        onConfirm={handleDelete}
        title="Hapus Banner"
        message={`Hapus banner "${deleteModal.data?.title}"?`}
        confirmLabel="Hapus"
        loading={deleteMutation.isPending}
      />
    </div>
  );
}
