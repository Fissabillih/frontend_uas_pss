import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { tokenStorage } from '@/api/axios';
import { useAuth } from '@/contexts/AuthContext';
import toast from 'react-hot-toast';

/**
 * Halaman ini hanya dikunjungi setelah redirect dari backend Google OAuth callback.
 * URL-nya: /auth/google/callback?accessToken=...&refreshToken=...
 * Tugas: simpan token → refresh user dari API → redirect ke home.
 */
export default function GoogleCallbackPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;
    handled.current = true;

    const accessToken = params.get('accessToken');
    const refreshToken = params.get('refreshToken');
    const error = params.get('error');

    if (error) {
      if (error === 'admin_google_not_allowed') {
        toast.error('Akun admin tidak dapat login dengan Google. Gunakan email dan password.');
      } else {
        toast.error('Login dengan Google gagal. Silakan coba lagi.');
      }
      navigate('/login', { replace: true });
      return;
    }

    if (!accessToken || !refreshToken) {
      toast.error('Login dengan Google gagal. Silakan coba lagi.');
      navigate('/login', { replace: true });
      return;
    }

    tokenStorage.setAccess(accessToken);
    tokenStorage.setRefresh(refreshToken);

    refreshUser().then(() => {
      toast.success('Berhasil masuk dengan Google!');
      navigate('/', { replace: true });
    }).catch(() => {
      tokenStorage.clear();
      toast.error('Gagal memuat profil. Silakan coba lagi.');
      navigate('/login', { replace: true });
    });
  }, [params, navigate, refreshUser]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-slate-600 text-sm font-medium">Sedang memproses login Google...</p>
      </div>
    </div>
  );
}
