import { Category, Product, StoreSettings } from '@/types';

export const mockSettings: StoreSettings = {
  id: 1,
  store_name: 'Dimsum Lituhayu',
  instagram_handle: '@dimsumlituhayu',
  whatsapp_number: '6281234567890',
  tagline: 'Dimsum fresh homemade pilihan isi 3 sampai 16 pcs. Untuk isi 3, 4, dan 6 belum termasuk chilli oil (tambah Rp2.000/cup).',
  chilli_oil_price: 2000,
  open_hours: 'Setiap hari, 10.00 - 21.00 WIB',
  address: 'Martapura, Ogan Komering Ulu Timur, Sumsel'
};

export const mockCategories: Category[] = [
  { id: 'cat-reguler', name: 'Dimsum Reguler', slug: 'dimsum-reguler' },
  { id: 'cat-ori', name: 'Dimsum Ori', slug: 'dimsum-ori' },
  { id: 'cat-addon', name: 'Tambahan / Saus', slug: 'tambahan-saus' }
];

export const mockProducts: Product[] = [
  {
    id: 'p-isi-3',
    category_id: 'cat-reguler',
    name: 'Dimsum isi 3',
    slug: 'dimsum-isi-3',
    price: 10000,
    unit: 'Isi 3 pcs',
    description: 'Porsi pas untuk camilan ringan. Catatan: belum termasuk chilli oil (bisa tambah Rp2.000 / cup).',
    packaging_info: 'Paper Box Food Grade',
    chili_oil_note: 'Belum termasuk chilli oil',
    image_url: '/images/dimsum-mentai.jpg',
    status: 'Tersedia',
    is_featured: false
  },
  {
    id: 'p-isi-4',
    category_id: 'cat-reguler',
    name: 'Dimsum isi 4',
    slug: 'dimsum-isi-4',
    price: 13000,
    unit: 'Isi 4 pcs',
    description: 'Porsi favorit untuk ngemil santai. Catatan: belum termasuk chilli oil (bisa tambah Rp2.000 / cup).',
    packaging_info: 'Kraft Eco Box Food Grade',
    chili_oil_note: 'Belum termasuk chilli oil',
    image_url: '/images/dimsum-mentai.jpg',
    status: 'Tersedia',
    is_featured: true
  },
  {
    id: 'p-isi-6',
    category_id: 'cat-reguler',
    name: 'Dimsum isi 6',
    slug: 'dimsum-isi-6',
    price: 20000,
    unit: 'Isi 6 pcs',
    description: 'Porsi kenyang sendiri atau berdua. Catatan: belum termasuk chilli oil (bisa tambah Rp2.000 / cup).',
    packaging_info: 'Kraft Eco Box Food Grade',
    chili_oil_note: 'Belum termasuk chilli oil',
    image_url: '/images/dimsum-keju.jpg',
    status: 'Tersedia',
    is_featured: true
  },
  {
    id: 'p-isi-8',
    category_id: 'cat-reguler',
    name: 'Dimsum isi 8',
    slug: 'dimsum-isi-8',
    price: 25000,
    unit: 'Isi 8 pcs',
    description: 'Porsi hemat untuk dinikmati bareng teman atau keluarga.',
    packaging_info: 'Kraft Eco Box Food Grade',
    chili_oil_note: 'Tersedia opsi tambah chilli oil (+2K/cup)',
    image_url: '/images/hero-dimsum.jpg',
    status: 'Tersedia',
    is_featured: true
  },
  {
    id: 'p-isi-16',
    category_id: 'cat-reguler',
    name: 'Dimsum isi 16',
    slug: 'dimsum-isi-16',
    price: 55000,
    unit: 'Isi 16 pcs',
    description: 'Paket besar cocok untuk kumpul keluarga, arisan, atau acara kampus.',
    packaging_info: 'Box Platter Kraft Besar',
    chili_oil_note: 'Tersedia opsi tambah chilli oil (+2K/cup)',
    image_url: '/images/platter-mix.jpg',
    status: 'Tersedia',
    is_featured: false
  },
  {
    id: 'p-ori-5',
    category_id: 'cat-ori',
    name: 'Dimsum Ori isi 5',
    slug: 'dimsum-ori-isi-5',
    price: 15000,
    unit: 'Isi 5 pcs',
    description: 'Dimsum ayam original lembut dengan cita rasa klasik gurih.',
    packaging_info: 'Paper Box Food Grade',
    chili_oil_note: 'Tersedia opsi tambah chilli oil (+2K/cup)',
    image_url: '/images/dimsum-original.jpg',
    status: 'Tersedia',
    is_featured: false
  },
  {
    id: 'p-ori-8',
    category_id: 'cat-ori',
    name: 'Dimsum Ori isi 8',
    slug: 'dimsum-ori-isi-8',
    price: 25000,
    unit: 'Isi 8 pcs',
    description: 'Porsi puas dimsum ayam original favorit semua usia.',
    packaging_info: 'Kraft Eco Box Food Grade',
    chili_oil_note: 'Tersedia opsi tambah chilli oil (+2K/cup)',
    image_url: '/images/dimsum-original.jpg',
    status: 'Tersedia',
    is_featured: false
  },
  {
    id: 'p-chilli-oil',
    category_id: 'cat-addon',
    name: 'Chilli Oil',
    slug: 'chilli-oil',
    price: 2000,
    unit: '1 cup',
    description: 'Tambahan chilli oil pedas gurih racikan rumah. Cocok untuk menu Dimsum isi 3, 4, 6 maupun varian lainnya.',
    packaging_info: 'Cup Saus Food Grade',
    chili_oil_note: 'Add-on saus terpisah',
    image_url: '/images/hero-dimsum.jpg',
    status: 'Tersedia',
    is_featured: false
  }
];
