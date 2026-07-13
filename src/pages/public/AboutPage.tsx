import { MapPin, Clock, Phone, Mail, Shield, Award, Truck, Users } from 'lucide-react';
import { useStoreProfile } from '@/hooks/useStore';
import { STORE_INFO } from '@/constants';

export default function AboutPage() {
  const { data } = useStoreProfile();
  const store = data?.data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-14">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          Tentang {store?.name ?? STORE_INFO.name}
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
          {store?.description ??
            'Toko Bangunan Mulya Abadi menyediakan berbagai kebutuhan material bangunan berkualitas tinggi dengan harga terjangkau. Melayani kebutuhan konstruksi rumah, gedung, dan renovasi sejak 1995.'}
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="grid md:grid-cols-2 gap-6 mb-14">
        <div className="bg-primary-50 border border-primary-100 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-primary-700 mb-3">Visi</h2>
          <p className="text-slate-700 leading-relaxed">
            Menjadi toko material bangunan terpercaya dan terlengkap di Pemalang yang memberikan kemudahan bagi masyarakat dalam membangun dan merenovasi hunian mereka.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-slate-700 mb-3">Misi</h2>
          <ul className="space-y-2 text-slate-600 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-primary-500 font-bold mt-0.5">•</span>
              Menyediakan produk material bangunan berkualitas dan berstandar SNI
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 font-bold mt-0.5">•</span>
              Memberikan harga kompetitif dengan pelayanan yang ramah
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 font-bold mt-0.5">•</span>
              Menyediakan layanan pengiriman cepat dan terpercaya
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 font-bold mt-0.5">•</span>
              Berkontribusi pada pembangunan Pemalang yang lebih baik
            </li>
          </ul>
        </div>
      </div>

      {/* Advantages */}
      <div className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Keunggulan Kami</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Truck, title: 'Gratis Ongkir', desc: 'Pengiriman gratis untuk seluruh area Kota Pemalang', color: 'bg-primary-100 text-primary-600' },
            { icon: Shield, title: 'Produk SNI', desc: 'Semua produk berstandar nasional Indonesia', color: 'bg-green-100 text-green-600' },
            { icon: Award, title: 'Terpercaya', desc: 'Lebih dari 25 tahun melayani pelanggan setia', color: 'bg-amber-100 text-amber-600' },
            { icon: Users, title: 'Layanan Prima', desc: 'Tim berpengalaman siap membantu Anda', color: 'bg-blue-100 text-blue-600' },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Business Hours & Contact */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-5">Jam Operasional</h2>
          <div className="space-y-4">
            {[
              { days: 'Senin – Sabtu', hours: store?.openMonFri ?? '07:30 – 17:00 WIB' },
              { days: 'Minggu', hours: store?.openSunday ?? '07:30 – 14:00 WIB' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                <Clock className="w-5 h-5 text-primary-500 shrink-0" />
                <div>
                  <p className="font-medium text-slate-700 text-sm">{item.days}</p>
                  <p className="text-slate-500 text-sm">{item.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-5">Informasi Kontak</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
              <span className="text-slate-600 text-sm">{store?.address ?? STORE_INFO.address}</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-primary-500 shrink-0" />
              <span className="text-slate-600 text-sm">{store?.phone ?? STORE_INFO.phone}</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-primary-500 shrink-0" />
              <span className="text-slate-600 text-sm">{store?.email ?? STORE_INFO.email}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Map */}
      <div className="mt-10 rounded-2xl overflow-hidden border border-slate-200 h-72">
        <iframe
          src={STORE_INFO.mapsEmbed}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Lokasi TB Mulya Abadi"
        />
      </div>
    </div>
  );
}
