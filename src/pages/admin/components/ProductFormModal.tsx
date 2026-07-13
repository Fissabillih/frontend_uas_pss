import { useEffect, useState, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, X, ImageOff } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { useCreateProduct, useUpdateProduct } from '@/hooks/useProducts';
import { getProductImage } from '@/utils/imageMap';
import { getErrorMessage } from '@/utils/error';
import { formatCurrency } from '@/utils/format';
import type { Product, Category } from '@/types';
import toast from 'react-hot-toast';

const schema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter').max(200),
  description: z.string().optional(),
  price: z.number({ invalid_type_error: 'Harga harus angka' }).min(0),
  stock: z.number({ invalid_type_error: 'Stok harus angka' }).int().min(0),
  weight: z.number().min(0).optional().nullable(),
  categoryId: z.string().min(1, 'Kategori wajib dipilih'),
  status: z.enum(['ACTIVE', 'INACTIVE', 'OUT_OF_STOCK']),
  isFeatured: z.boolean(),
});
type FormData = z.infer<typeof schema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  product?: Product;
  categories: Category[];
}

export default function ProductFormModal({ isOpen, onClose, product, categories }: Props) {
  const isEdit = !!product;
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [watchedName, setWatchedName] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '', description: '', price: 0, stock: 0,
      weight: undefined, categoryId: '', status: 'ACTIVE', isFeatured: false,
    },
  });

  // Watch name to derive slug for local image preview
  const nameValue = watch('name');
  useEffect(() => { setWatchedName(nameValue); }, [nameValue]);

  useEffect(() => {
    if (isOpen) {
      if (product) {
        reset({
          name: product.name,
          description: product.description ?? '',
          price: product.price,
          stock: product.stock,
          weight: product.weight ?? undefined,
          categoryId: product.categoryId,
          status: product.status,
          isFeatured: product.isFeatured,
        });
        setImagePreview(product.imageUrl ?? null);
        setWatchedName(product.name);
      } else {
        reset({ name: '', description: '', price: 0, stock: 0, categoryId: '', status: 'ACTIVE', isFeatured: false });
        setImagePreview(null);
        setWatchedName('');
      }
      setImageFile(null);
    }
  }, [isOpen, product, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data: FormData) => {
    try {
      const payload = { ...data, weight: data.weight ?? undefined };
      if (isEdit && product) {
        await updateMutation.mutateAsync({ id: product.id, data: payload, image: imageFile ?? undefined });
      } else {
        await createMutation.mutateAsync({ data: payload, image: imageFile ?? undefined });
      }
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  // Derive local image preview when no uploaded file and no remote URL
  const slugFromName = watchedName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  const localFallback = getProductImage(slugFromName) || (product ? getProductImage(product.slug) : '');
  const displayImage = imagePreview || localFallback || null;

  const categoryOptions = categories.map((c) => ({ value: c.id, label: c.name }));
  const priceValue = watch('price');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit: ${product?.name}` : 'Tambah Produk Baru'}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
        {/* Image area */}
        <div>
          <label className="label">Foto Produk</label>
          <div className="flex gap-4">
            {/* Preview */}
            <div className="w-32 h-28 rounded-xl overflow-hidden border-2 border-slate-200 bg-slate-50 shrink-0 flex items-center justify-center">
              {displayImage ? (
                <img src={displayImage} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-slate-300">
                  <ImageOff className="w-6 h-6 mb-1" />
                  <span className="text-xs">Preview</span>
                </div>
              )}
            </div>

            {/* Upload zone */}
            <div
              className="flex-1 border-2 border-dashed border-slate-300 rounded-xl p-4 cursor-pointer hover:border-primary-400 transition-colors flex flex-col items-center justify-center text-center"
              onClick={() => fileRef.current?.click()}
            >
              {imageFile ? (
                <div className="flex items-center gap-3 w-full">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <img src={imagePreview!} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-medium text-slate-700 truncate">{imageFile.name}</p>
                    <p className="text-xs text-slate-400">{(imageFile.size / 1024).toFixed(0)} KB</p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setImageFile(null); setImagePreview(null); }}
                    className="w-6 h-6 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="w-7 h-7 text-slate-300 mb-2" />
                  <p className="text-sm text-slate-500 font-medium">Klik untuk upload foto</p>
                  <p className="text-xs text-slate-400 mt-1">JPG, PNG, WebP · maks. 5MB</p>
                  {localFallback && !imageFile && (
                    <p className="text-xs text-primary-500 mt-2">
                      ✓ Menggunakan gambar lokal otomatis
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
        </div>

        {/* Fields */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <Input
              label="Nama Produk"
              {...register('name')}
              error={errors.name?.message}
              required
              placeholder="Contoh: Semen Portland Holcim 50kg"
            />
          </div>
          <div className="sm:col-span-2">
            <Textarea
              label="Deskripsi"
              {...register('description')}
              error={errors.description?.message}
              placeholder="Deskripsi detail produk..."
              rows={3}
            />
          </div>

          {/* Price */}
          <div>
            <label className="label">Harga (Rp) <span className="text-red-500">*</span></label>
            <Controller
              control={control}
              name="price"
              render={({ field }) => (
                <input
                  type="number"
                  value={field.value}
                  onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                  className="input-field"
                  placeholder="0"
                  min="0"
                />
              )}
            />
            {priceValue > 0 && (
              <p className="text-xs text-slate-400 mt-1">{formatCurrency(priceValue)}</p>
            )}
            {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>}
          </div>

          {/* Stock */}
          <div>
            <label className="label">Stok <span className="text-red-500">*</span></label>
            <Controller
              control={control}
              name="stock"
              render={({ field }) => (
                <input
                  type="number"
                  value={field.value}
                  onChange={(e) => field.onChange(parseInt(e.target.value, 10) || 0)}
                  className="input-field"
                  placeholder="0"
                  min="0"
                />
              )}
            />
            {errors.stock && <p className="mt-1 text-xs text-red-500">{errors.stock.message}</p>}
          </div>

          {/* Weight */}
          <div>
            <label className="label">Berat (kg)</label>
            <Controller
              control={control}
              name="weight"
              render={({ field }) => (
                <input
                  type="number"
                  value={field.value ?? ''}
                  onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : null)}
                  className="input-field"
                  placeholder="Opsional"
                  step="0.01"
                  min="0"
                />
              )}
            />
          </div>

          {/* Category */}
          <Controller
            control={control}
            name="categoryId"
            render={({ field }) => (
              <Select
                label="Kategori"
                options={categoryOptions}
                placeholder="-- Pilih Kategori --"
                value={field.value}
                onChange={field.onChange}
                error={errors.categoryId?.message}
                required
              />
            )}
          />

          {/* Status */}
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <Select
                label="Status"
                options={[
                  { value: 'ACTIVE',       label: 'Aktif' },
                  { value: 'INACTIVE',     label: 'Tidak Aktif' },
                  { value: 'OUT_OF_STOCK', label: 'Stok Habis' },
                ]}
                value={field.value}
                onChange={field.onChange}
                required
              />
            )}
          />

          {/* Featured toggle */}
          <div className="flex items-center sm:col-span-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <Controller
                control={control}
                name="isFeatured"
                render={({ field }) => (
                  <input
                    type="checkbox"
                    checked={field.value}
                    onChange={field.onChange}
                    className="w-4 h-4 text-primary-600 border-slate-300 rounded"
                  />
                )}
              />
              <div>
                <span className="text-sm font-medium text-slate-700">Produk Unggulan</span>
                <p className="text-xs text-slate-400">Ditampilkan di halaman utama</p>
              </div>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
          <Button type="button" variant="ghost" onClick={onClose}>Batal</Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {isEdit ? 'Simpan Perubahan' : 'Tambah Produk'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
