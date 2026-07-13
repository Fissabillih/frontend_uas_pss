import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Truck, Shield, Award, Headphones,
  ChevronRight, ChevronLeft, MapPin, Clock, Phone,
  ChevronDown,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useFeaturedProducts, useNewestProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { useStoreProfile } from '@/hooks/useStore';
import { CategoryCardSkeleton } from '@/components/ui/Skeleton';
import { STORE_INFO } from '@/constants';
import { heroImages, getCategoryImage } from '@/utils/imageMap';

const advantages = [
  { icon: Truck,      title: 'Gratis Ongkir',         desc: 'Gratis ongkos kirim untuk seluruh wilayah Kota Pemalang',  color: 'bg-primary-100 text-primary-600' },
  { icon: Shield,     title: 'Produk Berkualitas',     desc: 'Semua produk terjamin kualitasnya dengan standar SNI',     color: 'bg-green-100 text-green-600'   },
  { icon: Award,      title: 'Harga Terjangkau',       desc: 'Harga kompetitif langsung dari distributor resmi',         color: 'bg-amber-100 text-amber-600'   },
  { icon: Headphones, title: 'Pelayanan Profesional',  desc: 'Tim kami siap membantu kebutuhan material Anda',           color: 'bg-blue-100 text-blue-600'     },
];

const faqs = [
  { q: 'Apakah tersedia layanan antar?',         a: 'Ya! Kami menyediakan layanan antar gratis untuk seluruh wilayah Kota Pemalang. Untuk di luar kota, akan dikenakan biaya pengiriman sesuai jarak.' },
  { q: 'Apakah bisa membeli dalam jumlah besar?', a: 'Tentu saja. Kami melayani pembelian partai besar untuk proyek konstruksi, kontraktor, dan developer. Hubungi kami untuk mendapatkan harga spesial.' },
  { q: 'Bagaimana jam operasional?',              a: 'Kami buka Senin–Sabtu pukul 07:30–17:00 WIB dan Minggu pukul 07:30–14:00 WIB.' },
  { q: 'Apakah menerima pembayaran transfer?',    a: 'Ya, kami menerima pembayaran tunai maupun transfer bank. Hubungi kami untuk informasi rekening.' },
];

const whyChooseUs = [
  { title: 'Toko Terpercaya',  desc: 'Berpengalaman sejak 1995 melayani pelanggan setia di Pemalang' },
  { title: 'Produk Lengkap',   desc: 'Lebih dari 500 jenis produk material bangunan tersedia' },
  { title: 'Pelayanan Cepat',  desc: 'Proses order dan pengiriman cepat tanpa hambatan' },
  { title: 'Harga Bersaing',   desc: 'Dapatkan harga terbaik langsung dari sumber terpercaya' },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="font-medium text-slate-800 text-sm">{q}</span>
        <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-5 pb-4">
          <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

// ── Hero Slider ────────────────────────────────────────────
function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + heroImages.length) % heroImages.length);
  const next = () => setCurrent((c) => (c + 1) % heroImages.length);

  return (
    <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={heroImages[current].src}
          alt={heroImages[current].alt}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Caption overlay */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-4">
        <p className="text-white text-sm font-medium">{heroImages[current].alt}</p>
      </div>

      {/* Arrow controls */}
      <button
        onClick={prev}
        aria-label="Gambar sebelumnya"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Gambar berikutnya"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-10 inset-x-0 flex justify-center gap-1.5">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-white w-5' : 'bg-white/50'}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const { data: featuredData, isLoading: loadingFeatured } = useFeaturedProducts(8);
  const { data: newestData,   isLoading: loadingNewest   } = useNewestProducts(8);
  const { data: catData,      isLoading: loadingCats      } = useCategories({ isActive: true, limit: 100 });
  const { data: storeData } = useStoreProfile();

  const featured   = featuredData?.data ?? [];
  const newest     = newestData?.data   ?? [];
  const categories = catData?.data      ?? [];
  const store      = storeData?.data;

  return (
    <div>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.3),transparent_60%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-500/20 rounded-full border border-primary-500/30 text-primary-400 text-xs font-medium mb-6">
                <Truck className="w-3.5 h-3.5" />
                Gratis Ongkir Wilayah Pemalang Kota
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-4">
                TB Mulya Abadi
                <span className="block text-primary-400">Material Terpercaya</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg">
                Menyediakan berbagai kebutuhan material bangunan berkualitas dengan harga kompetitif untuk pembangunan rumah, renovasi, hingga proyek konstruksi.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg font-semibold transition-colors">
                  Lihat Produk <ChevronRight className="w-4 h-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 border border-slate-600 hover:border-slate-400 rounded-lg font-semibold transition-colors">
                  Hubungi Kami
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="hidden lg:block"
            >
              <HeroSlider />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Advantages ─────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Keunggulan Kami</h2>
            <p className="text-slate-500 mt-2">Kenapa memilih TB Mulya Abadi</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="text-center p-6 rounded-xl border border-slate-200 hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Popular Categories ──────────────────────────────── */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Kategori Populer</h2>
              <p className="text-slate-500 mt-1">Temukan produk berdasarkan kategori</p>
            </div>
            <Link to="/categories" className="hidden sm:flex items-center gap-1 text-primary-600 hover:text-primary-700 font-semibold text-sm">
              Lihat semua <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingCats ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {Array.from({ length: 10 }).map((_, i) => <CategoryCardSkeleton key={i} />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {categories.slice(0, 10).map((cat) => {
                const catImg = getCategoryImage(cat.slug);
                return (
                  <Link
                    key={cat.id}
                    to={`/categories/${cat.slug}`}
                    className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-primary-300 hover:shadow-md transition-all"
                  >
                    {catImg ? (
                      <div className="aspect-[4/3] overflow-hidden">
                        <img src={catImg} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                      </div>
                    ) : (
                      <div className="aspect-[4/3] bg-slate-100 flex items-center justify-center">
                        <span className="text-3xl">📦</span>
                      </div>
                    )}
                    <div className="p-3 text-center">
                      <h3 className="font-semibold text-slate-800 text-sm group-hover:text-primary-600 transition-colors">
                        {cat.name}
                      </h3>
                      {cat.productCount !== undefined && (
                        <p className="text-xs text-slate-400 mt-0.5">{cat.productCount} produk</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          <div className="sm:hidden text-center mt-6">
            <Link to="/categories" className="text-primary-600 font-semibold text-sm">Lihat semua kategori →</Link>
          </div>
        </div>
      </section>

      {/* ── Featured Products ───────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Produk Unggulan</h2>
              <p className="text-slate-500 mt-1">Pilihan terbaik dari TB Mulya Abadi</p>
            </div>
            <Link to="/products?isFeatured=true" className="hidden sm:flex items-center gap-1 text-primary-600 hover:text-primary-700 font-semibold text-sm">
              Lihat semua <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <ProductGrid products={featured} loading={loadingFeatured} skeletonCount={8} columns={4} />
        </div>
      </section>

      {/* ── Newest Products ─────────────────────────────────── */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Produk Terbaru</h2>
              <p className="text-slate-500 mt-1">Produk baru yang baru saja ditambahkan</p>
            </div>
            <Link to="/products?sort=newest" className="hidden sm:flex items-center gap-1 text-primary-600 hover:text-primary-700 font-semibold text-sm">
              Lihat semua <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <ProductGrid products={newest} loading={loadingNewest} skeletonCount={8} columns={4} />
        </div>
      </section>

      {/* ── Store Info ──────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">{store?.name ?? STORE_INFO.name}</h2>
              <p className="text-slate-500 leading-relaxed mb-6">
                {store?.description ?? 'Toko Bangunan Mulya Abadi menyediakan berbagai kebutuhan material bangunan berkualitas tinggi dengan harga terjangkau.'}
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{store?.address ?? STORE_INFO.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
                  <div className="text-sm text-slate-600">
                    <p>Senin–Sabtu: {store?.openMonFri ?? '07:30–17:00'} WIB</p>
                    <p>Minggu: {store?.openSunday ?? '07:30–14:00'} WIB</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary-500 shrink-0" />
                  <span className="text-slate-600 text-sm">{store?.phone ?? STORE_INFO.phone}</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors">
                  Hubungi Kami <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden h-72 lg:h-80 bg-slate-100">
              <iframe
                src={STORE_INFO.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi TB Mulya Abadi"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ───────────────────────────────────── */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold">Mengapa Memilih Kami?</h2>
            <p className="text-slate-400 mt-2">Kami berkomitmen memberikan yang terbaik</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="text-center p-6 rounded-xl border border-slate-700 hover:border-primary-500 transition-colors">
                <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center mx-auto mb-4 text-white font-bold">{i + 1}</div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Pertanyaan Umum</h2>
            <p className="text-slate-500 mt-2">Jawaban atas pertanyaan yang sering diajukan</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
