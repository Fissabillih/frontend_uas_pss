import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Store } from 'lucide-react';
import { useStoreProfile, useUpdateStoreProfile } from '@/hooks/useStore';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Alert } from '@/components/ui/Alert';
import { getErrorMessage } from '@/utils/error';
import toast from 'react-hot-toast';

const schema = z.object({
  name: z.string().min(2).max(200),
  description: z.string().optional(),
  address: z.string().min(5).max(500),
  city: z.string().min(2).max(100),
  province: z.string().min(2).max(100),
  postalCode: z.string().optional(),
  phone: z.string().min(1),
  email: z.string().email().optional().or(z.literal('')),
  website: z.string().url().optional().or(z.literal('')),
  openMonFri: z.string().max(20),
  openSaturday: z.string().max(20),
  openSunday: z.string().max(20),
  isDeliveryFree: z.boolean(),
  deliveryNote: z.string().optional(),
  whatsappNumber: z.string().optional(),
  instagramUrl: z.string().url().optional().or(z.literal('')),
  facebookUrl: z.string().url().optional().or(z.literal('')),
});

type FormData = z.infer<typeof schema>;

export default function StoreAdminPage() {
  const { data, isLoading } = useStoreProfile();
  const store = data?.data;
  const updateMutation = useUpdateStoreProfile();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '', description: '', address: '', city: '', province: '',
      postalCode: '', phone: '', email: '', website: '',
      openMonFri: '07:30-17:00', openSaturday: '07:30-17:00', openSunday: '07:30-14:00',
      isDeliveryFree: true, deliveryNote: '', whatsappNumber: '',
      instagramUrl: '', facebookUrl: '',
    },
  });

  useEffect(() => {
    if (store) {
      reset({
        name: store.name,
        description: store.description ?? '',
        address: store.address,
        city: store.city,
        province: store.province,
        postalCode: store.postalCode ?? '',
        phone: store.phone,
        email: store.email ?? '',
        website: store.website ?? '',
        openMonFri: store.openMonFri,
        openSaturday: store.openSaturday,
        openSunday: store.openSunday,
        isDeliveryFree: store.isDeliveryFree,
        deliveryNote: store.deliveryNote ?? '',
        whatsappNumber: store.whatsappNumber ?? '',
        instagramUrl: store.instagramUrl ?? '',
        facebookUrl: store.facebookUrl ?? '',
      });
    }
  }, [store, reset]);

  const onSubmit = async (data: FormData) => {
    try {
      await updateMutation.mutateAsync({
        ...data,
        email: data.email || undefined,
        website: data.website || undefined,
        instagramUrl: data.instagramUrl || undefined,
        facebookUrl: data.facebookUrl || undefined,
      });
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-12 bg-slate-200 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
          <Store className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Profil Toko</h1>
          <p className="text-slate-500 text-sm">Kelola informasi toko TB Mulya Abadi</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic info */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <h2 className="font-semibold text-slate-800">Informasi Dasar</h2>
          <Input label="Nama Toko" {...register('name')} error={errors.name?.message} required />
          <Textarea label="Deskripsi" {...register('description')} error={errors.description?.message} placeholder="Deskripsi singkat toko..." />
          <Input label="Alamat Lengkap" {...register('address')} error={errors.address?.message} required />
          <div className="grid sm:grid-cols-3 gap-5">
            <Input label="Kota" {...register('city')} error={errors.city?.message} required />
            <Input label="Provinsi" {...register('province')} error={errors.province?.message} required />
            <Input label="Kode Pos" {...register('postalCode')} error={errors.postalCode?.message} placeholder="52319" />
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <h2 className="font-semibold text-slate-800">Kontak</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <Input label="Telepon" {...register('phone')} error={errors.phone?.message} required placeholder="+62287-321456" />
            <Input label="WhatsApp" {...register('whatsappNumber')} error={errors.whatsappNumber?.message} placeholder="+6281234567890" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Input type="email" label="Email" {...register('email')} error={errors.email?.message} placeholder="info@toko.com" />
            <Input label="Website" {...register('website')} error={errors.website?.message} placeholder="https://..." />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Input label="Instagram URL" {...register('instagramUrl')} error={errors.instagramUrl?.message} placeholder="https://instagram.com/..." />
            <Input label="Facebook URL" {...register('facebookUrl')} error={errors.facebookUrl?.message} placeholder="https://facebook.com/..." />
          </div>
        </div>

        {/* Operating hours */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <h2 className="font-semibold text-slate-800">Jam Operasional</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            <Input label="Senin–Jumat" {...register('openMonFri')} error={errors.openMonFri?.message} placeholder="07:30-17:00" />
            <Input label="Sabtu" {...register('openSaturday')} error={errors.openSaturday?.message} placeholder="07:30-17:00" />
            <Input label="Minggu" {...register('openSunday')} error={errors.openSunday?.message} placeholder="07:30-14:00" />
          </div>
        </div>

        {/* Delivery */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <h2 className="font-semibold text-slate-800">Pengiriman</h2>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" {...register('isDeliveryFree')} className="w-4 h-4 text-primary-600 rounded border-slate-300" />
            <span className="text-sm font-medium text-slate-700">Gratis ongkos kirim (untuk area tertentu)</span>
          </label>
          <Input label="Catatan Pengiriman" {...register('deliveryNote')} error={errors.deliveryNote?.message} placeholder="Contoh: Gratis ongkir wilayah Kota Pemalang" />
        </div>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={() => reset()}>Reset</Button>
          <Button type="submit" variant="primary" loading={isSubmitting} disabled={!isDirty}>
            Simpan Perubahan
          </Button>
        </div>
      </form>
    </div>
  );
}
