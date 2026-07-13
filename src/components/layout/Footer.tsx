import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail, ShoppingBag, Instagram, Facebook, ArrowUp } from 'lucide-react';
import { STORE_INFO } from '@/constants';

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-700">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-white text-base leading-tight">TB Mulya Abadi</p>
                <p className="text-[10px] text-slate-400">Pusat Material Bangunan</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Menyediakan berbagai kebutuhan material bangunan berkualitas dengan harga kompetitif untuk area Pemalang dan sekitarnya.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-primary-600 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-primary-600 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Tautan Cepat</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Beranda' },
                { to: '/products', label: 'Katalog Produk' },
                { to: '/categories', label: 'Kategori' },
                { to: '/about', label: 'Tentang Kami' },
                { to: '/contact', label: 'Hubungi Kami' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Jam Operasional</h3>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 text-sm">
                <Clock className="w-4 h-4 text-primary-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-300">Senin – Sabtu</p>
                  <p className="text-slate-400">07:30 – 17:00 WIB</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <Clock className="w-4 h-4 text-primary-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-300">Minggu</p>
                  <p className="text-slate-400">07:30 – 14:00 WIB</p>
                </div>
              </li>
            </ul>

            <div className="mt-5 px-3 py-2.5 rounded-lg bg-primary-900/40 border border-primary-800/40">
              <p className="text-xs font-medium text-primary-400">
                {STORE_INFO.advantages}
              </p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-primary-500 mt-0.5 shrink-0" />
                <span className="text-slate-400">{STORE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Phone className="w-4 h-4 text-primary-500 shrink-0" />
                <span className="text-slate-400">{STORE_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Mail className="w-4 h-4 text-primary-500 shrink-0" />
                <span className="text-slate-400">{STORE_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} TB Mulya Abadi. Hak cipta dilindungi.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Ke atas
          </button>
        </div>
      </div>
    </footer>
  );
}
