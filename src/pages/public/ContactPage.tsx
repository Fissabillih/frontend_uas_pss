import { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { useStoreProfile } from '@/hooks/useStore';
import { STORE_INFO } from '@/constants';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const { data } = useStoreProfile();
  const store = data?.data;

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    toast.success('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    setForm({ name: '', email: '', subject: '', message: '' });
    setSending(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Hubungi Kami</h1>
        <p className="text-slate-500 max-w-xl mx-auto">
          Ada pertanyaan tentang produk atau pemesanan? Tim kami siap membantu Anda.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-10">
        {/* Left: contact info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-7">
            <h2 className="font-bold text-slate-900 text-lg mb-5">Informasi Toko</h2>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-700 text-sm">Alamat</p>
                  <p className="text-slate-500 text-sm mt-0.5">{store?.address ?? STORE_INFO.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-700 text-sm">Jam Buka</p>
                  <p className="text-slate-500 text-sm mt-0.5">Senin–Sabtu: {store?.openMonFri ?? '07:30–17:00'} WIB</p>
                  <p className="text-slate-500 text-sm">Minggu: {store?.openSunday ?? '07:30–14:00'} WIB</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-700 text-sm">Telepon / WhatsApp</p>
                  <p className="text-slate-500 text-sm mt-0.5">{store?.phone ?? STORE_INFO.phone}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-700 text-sm">Email</p>
                  <p className="text-slate-500 text-sm mt-0.5">{store?.email ?? STORE_INFO.email}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 h-56">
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

        {/* Right: contact form */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-200 p-7">
            <h2 className="font-bold text-slate-900 text-lg mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Input
                  label="Nama Lengkap"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nama Anda"
                  required
                />
                <Input
                  type="email"
                  label="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@contoh.com"
                  required
                />
              </div>
              <Input
                label="Subjek"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Pertanyaan tentang produk, pemesanan, dll"
                required
              />
              <Textarea
                label="Pesan"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tuliskan pesan Anda di sini..."
                rows={5}
                required
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={sending}
                iconRight={<Send className="w-4 h-4" />}
                className="w-full"
              >
                Kirim Pesan
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
