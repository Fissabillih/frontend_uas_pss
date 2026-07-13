import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShoppingBag } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { GoogleButton } from '@/components/ui/GoogleButton';
import { getErrorMessage } from '@/utils/error';
import { cn } from '@/utils/cn';
import toast from 'react-hot-toast';

const schema = z
  .object({
    name: z.string().min(2, 'Nama minimal 2 karakter').max(100),
    email: z.string().email('Format email tidak valid'),
    password: z
      .string()
      .min(8, 'Password minimal 8 karakter')
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Harus mengandung huruf besar, kecil, dan angka'),
    confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi'),
    phone: z.string().optional(),
    agree: z.boolean().refine((v) => v, 'Anda harus menyetujui syarat dan ketentuan'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Konfirmasi password tidak cocok',
    path: ['confirmPassword'],
  });

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      await registerUser({ name: data.name, email: data.email, password: data.password, phone: data.phone });
      toast.success('Pendaftaran berhasil! Selamat datang.');
      navigate('/');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const fieldClass = (hasError?: boolean) =>
    cn(
      'w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-800 placeholder-slate-400',
      'focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-colors',
      hasError ? 'border-red-400' : 'border-slate-300',
    );

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg">TB Mulya Abadi</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Buat Akun Baru</h1>
          <p className="text-slate-500 text-sm mt-1">Daftar untuk mulai berbelanja material bangunan</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                {...register('name')}
                placeholder="Nama Anda"
                className={fieldClass(!!errors.name)}
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                {...register('email')}
                placeholder="email@contoh.com"
                autoComplete="email"
                className={fieldClass(!!errors.email)}
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">No. Telepon</label>
              <input
                type="tel"
                {...register('phone')}
                placeholder="+62 812 3456 7890"
                className={fieldClass(!!errors.phone)}
              />
              {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  {...register('password')}
                  placeholder="Min. 8 karakter"
                  className={cn(fieldClass(!!errors.password), 'pr-11')}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Konfirmasi Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showCpw ? 'text' : 'password'}
                  {...register('confirmPassword')}
                  placeholder="Ulangi password"
                  className={cn(fieldClass(!!errors.confirmPassword), 'pr-11')}
                />
                <button type="button" onClick={() => setShowCpw(!showCpw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  {showCpw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword.message}</p>}
            </div>

            <div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" {...register('agree')} className="mt-0.5 w-4 h-4 text-primary-600 border-slate-300 rounded" />
                <span className="text-sm text-slate-600">
                  Saya menyetujui{' '}
                  <span className="text-primary-600 font-medium">syarat & ketentuan</span> yang berlaku
                </span>
              </label>
              {errors.agree && <p className="mt-1 text-xs text-red-500">{errors.agree.message}</p>}
            </div>

            <Button type="submit" variant="primary" size="lg" loading={isSubmitting} className="w-full">
              Daftar Sekarang
            </Button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-sm text-slate-500">
              Sudah punya akun?{' '}
              <Link to="/login" className="text-primary-600 font-semibold hover:underline">
                Masuk
              </Link>
            </p>
          </div>

          {/* Divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs text-slate-400">atau daftar dengan</span>
            </div>
          </div>

          <GoogleButton label="Daftar dengan Google" />
        </div>

        <div className="mt-4 text-center">
          <Link to="/" className="text-sm text-slate-400 hover:text-slate-600">← Kembali ke beranda</Link>
        </div>
      </div>
    </div>
  );
}
