import { useState } from 'react';
import { User, Lock, LogOut, Edit2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/contexts/AuthContext';
import { userApi } from '@/api/user.api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert } from '@/components/ui/Alert';
import { formatDate } from '@/utils/format';
import { ROLE_LABELS } from '@/constants';
import { getErrorMessage } from '@/utils/error';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const profileSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter').max(100),
  phone: z.string().optional(),
  address: z.string().optional(),
});

const pwSchema = z
  .object({
    currentPassword: z.string().min(1, 'Password lama wajib diisi'),
    newPassword: z
      .string()
      .min(8, 'Password minimal 8 karakter')
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Harus mengandung huruf besar, kecil, dan angka'),
    confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi'),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Konfirmasi password tidak cocok',
    path: ['confirmPassword'],
  });

type ProfileForm = z.infer<typeof profileSchema>;
type PwForm = z.infer<typeof pwSchema>;

export default function ProfilePage() {
  const { user, refreshUser, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'profile' | 'password'>('profile');
  const [successMsg, setSuccessMsg] = useState('');

  const profileForm = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name ?? '', phone: user?.phone ?? '', address: user?.address ?? '' },
  });

  const pwForm = useForm<PwForm>({ resolver: zodResolver(pwSchema) });

  const onProfileSave = async (data: ProfileForm) => {
    try {
      await userApi.updateProfile(data);
      await refreshUser();
      setSuccessMsg('Profil berhasil diperbarui');
      toast.success('Profil berhasil diperbarui');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const onPasswordChange = async (data: PwForm) => {
    try {
      await userApi.changePassword({ currentPassword: data.currentPassword, newPassword: data.newPassword });
      pwForm.reset();
      setSuccessMsg('Password berhasil diubah');
      toast.success('Password berhasil diubah');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Berhasil keluar');
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">Profil Saya</h1>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-6">
        {/* User summary */}
        <div className="p-6 bg-gradient-to-r from-primary-50 to-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-primary-600 flex items-center justify-center text-white font-bold text-2xl">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
              <p className="text-slate-500 text-sm">{user.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs bg-primary-100 text-primary-700 font-medium px-2 py-0.5 rounded-full">
                  {ROLE_LABELS[user.role]}
                </span>
                <span className="text-xs text-slate-400">
                  Bergabung {formatDate(user.createdAt)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          {[
            { key: 'profile', icon: User, label: 'Informasi Profil' },
            { key: 'password', icon: Lock, label: 'Ganti Password' },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                onClick={() => { setTab(t.key as typeof tab); setSuccessMsg(''); }}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 -mb-px ${
                  tab === t.key
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <div className="p-6">
          {successMsg && (
            <Alert variant="success" message={successMsg} onClose={() => setSuccessMsg('')} className="mb-5" />
          )}

          {tab === 'profile' && (
            <form onSubmit={profileForm.handleSubmit(onProfileSave)} className="space-y-5">
              <Input
                label="Nama Lengkap"
                {...profileForm.register('name')}
                error={profileForm.formState.errors.name?.message}
                required
              />
              <div>
                <label className="label">Email</label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="input-field bg-slate-50 cursor-not-allowed"
                />
                <p className="text-xs text-slate-400 mt-1">Email tidak dapat diubah</p>
              </div>
              <Input
                label="No. Telepon"
                {...profileForm.register('phone')}
                error={profileForm.formState.errors.phone?.message}
                placeholder="+62 812 3456 7890"
              />
              <Input
                label="Alamat"
                {...profileForm.register('address')}
                error={profileForm.formState.errors.address?.message}
                placeholder="Alamat lengkap Anda"
              />
              <div className="flex items-center gap-3">
                <Button
                  type="submit"
                  variant="primary"
                  loading={profileForm.formState.isSubmitting}
                  iconLeft={<Edit2 className="w-4 h-4" />}
                >
                  Simpan Perubahan
                </Button>
              </div>
            </form>
          )}

          {tab === 'password' && (
            <form onSubmit={pwForm.handleSubmit(onPasswordChange)} className="space-y-5">
              <Input
                type="password"
                label="Password Lama"
                {...pwForm.register('currentPassword')}
                error={pwForm.formState.errors.currentPassword?.message}
                required
              />
              <Input
                type="password"
                label="Password Baru"
                {...pwForm.register('newPassword')}
                error={pwForm.formState.errors.newPassword?.message}
                required
              />
              <Input
                type="password"
                label="Konfirmasi Password Baru"
                {...pwForm.register('confirmPassword')}
                error={pwForm.formState.errors.confirmPassword?.message}
                required
              />
              <Button
                type="submit"
                variant="primary"
                loading={pwForm.formState.isSubmitting}
                iconLeft={<Lock className="w-4 h-4" />}
              >
                Ganti Password
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* Logout */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-800 mb-1">Keluar dari Akun</h3>
        <p className="text-slate-500 text-sm mb-4">Anda akan keluar dari semua perangkat.</p>
        <Button
          variant="danger"
          onClick={handleLogout}
          iconLeft={<LogOut className="w-4 h-4" />}
        >
          Keluar
        </Button>
      </div>
    </div>
  );
}
