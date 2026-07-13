export const STORE_INFO = {
  name: 'TB Mulya Abadi',
  tagline: 'Pusat Material Bangunan Terpercaya',
  address: 'Jl. Gatot Subroto No.113, Bojongbata, Pemalang, Jawa Tengah, Indonesia',
  city: 'Pemalang',
  province: 'Jawa Tengah',
  phone: '+62287-321456',
  whatsapp: '+6281234567890',
  email: 'info@tbmulyaabadi.com',
  website: 'https://tbmulyaabadi.com',
  hours: {
    weekday: 'Senin - Sabtu: 07:30 - 17:00 WIB',
    sunday: 'Minggu: 07:30 - 14:00 WIB',
  },
  advantages: 'Gratis Ongkos Kirim Wilayah Kota Pemalang',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.3!2d109.3784!3d-6.8913!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTMnMjguNiJTIDEwOcKwMjInNDIuMiJF!5e0!3m2!1sen!2sid!4v1234567890',
} as const;

export const PRODUCT_STATUS_LABELS: Record<string, string> = {
  ACTIVE: 'Aktif',
  INACTIVE: 'Tidak Aktif',
  OUT_OF_STOCK: 'Stok Habis',
};

export const PRODUCT_STATUS_COLORS: Record<string, string> = {
  ACTIVE: 'bg-green-100 text-green-700',
  INACTIVE: 'bg-slate-100 text-slate-700',
  OUT_OF_STOCK: 'bg-red-100 text-red-700',
};

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Terbaru' },
  { value: 'oldest', label: 'Terlama' },
  { value: 'price_asc', label: 'Harga: Rendah ke Tinggi' },
  { value: 'price_desc', label: 'Harga: Tinggi ke Rendah' },
  { value: 'alphabetical', label: 'A-Z' },
] as const;

export const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'Administrator',
  USER: 'Pelanggan',
};

export const PAGE_SIZES = [10, 20, 50, 100];

export const CATEGORY_ICONS: Record<string, string> = {
  semen: '🏗️',
  bata: '🧱',
  atap: '🏠',
  cat: '🎨',
  besi: '⚙️',
  keramik: '🔲',
  'pipa-pvc': '🔧',
  kayu: '🪵',
  pasir: '⛱️',
  kerikil: '🪨',
  listrik: '⚡',
  alat: '🔨',
  'peralatan-air': '💧',
};
