import { Link, useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-6">
          <p className="text-8xl font-bold text-slate-200 select-none">404</p>
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto -mt-4 mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">Halaman Tidak Ditemukan</h1>
        <p className="text-slate-500 mb-8">
          Halaman yang Anda cari tidak ada atau telah dipindahkan. Coba kembali ke beranda.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={() => navigate(-1)}
            variant="ghost"
            iconLeft={<ArrowLeft className="w-4 h-4" />}
          >
            Kembali
          </Button>
          <Button
            variant="primary"
            iconLeft={<Home className="w-4 h-4" />}
            onClick={() => navigate('/')}
          >
            Ke Beranda
          </Button>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-400 mb-3">Atau cari produk yang Anda butuhkan:</p>
          <Link
            to="/products"
            className="text-sm text-primary-600 hover:text-primary-700 font-medium hover:underline"
          >
            Lihat Semua Produk →
          </Link>
        </div>
      </div>
    </div>
  );
}
