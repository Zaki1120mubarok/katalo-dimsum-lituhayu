import { Category, Product, StoreSettings } from '@/types';

export const mockSettings: StoreSettings = {
  id: 1,
  store_name: 'Dimsum Lituhayu',
  whatsapp_number: '6281234567890',
  tagline: 'Dibuat fresh setiap hari dengan bahan ayam pilihan, saus mentai torch creamy, dan chili oil racikan rumah.',
  open_hours: 'Setiap hari, 10.00 - 21.00 WIB',
  address: 'Martapura, Ogan Komering Ulu Timur, Sumsel'
};

export const mockCategories: Category[] = [
  { id: 'cat-mentai', name: 'Dimsum Mentai', slug: 'dimsum-mentai' },
  { id: 'cat-kukus', name: 'Dimsum Kukus', slug: 'dimsum-kukus' },
  { id: 'cat-goreng', name: 'Dimsum Goreng', slug: 'dimsum-goreng' },
  { id: 'cat-platter', name: 'Paket Platter', slug: 'paket-platter' }
];

export const mockProducts: Product[] = [
  {
    id: 'p1',
    category_id: 'cat-mentai',
    name: 'Dimsum Mentai Original',
    slug: 'dimsum-mentai-original',
    price: 25000,
    unit: 'Isi 4 pcs',
    description: 'Siomay ayam lembut disiram saus mentai creamy gurih yang di-torch wangi dengan taburan nori panggang.',
    packaging_info: 'Kraft Eco Box Food Grade',
    image_url: '/images/dimsum-mentai.jpg',
    status: 'Tersedia',
    is_featured: true
  },
  {
    id: 'p2',
    category_id: 'cat-kukus',
    name: 'Dimsum Ayam Original',
    slug: 'dimsum-ayam-original',
    price: 18000,
    unit: 'Isi 6 pcs',
    description: 'Klasik favorit semua usia dengan daging ayam cincang juicy dan parutan wortel segar.',
    packaging_info: 'Paper Box Food Grade',
    image_url: '/images/dimsum-original.jpg',
    status: 'Tersedia',
    is_featured: true
  },
  {
    id: 'p3',
    category_id: 'cat-kukus',
    name: 'Dimsum Keju Lumer',
    slug: 'dimsum-keju-lumer',
    price: 24000,
    unit: 'Isi 5 pcs',
    description: 'Dimsum ayam hangat dengan lelehan keju mozzarella keemasan dan taburan peterseli.',
    packaging_info: 'Kraft Eco Box Food Grade',
    image_url: '/images/dimsum-keju.jpg',
    status: 'Tersedia',
    is_featured: true
  },
  {
    id: 'p4',
    category_id: 'cat-goreng',
    name: 'Dimsum Rambutan Goreng',
    slug: 'dimsum-rambutan-goreng',
    price: 20000,
    unit: 'Isi 5 pcs',
    description: 'Bola ayam udang berbalut kulit pangsit iris yang digoreng renyah keemasan + saus asam manis.',
    packaging_info: 'Tray Kraft Eco Friendly',
    image_url: '/images/dimsum-rambutan.jpg',
    status: 'Tersedia',
    is_featured: false
  },
  {
    id: 'p5',
    category_id: 'cat-platter',
    name: 'Platter Mix Lituhayu',
    slug: 'platter-mix-lituhayu',
    price: 68000,
    unit: 'Isi 16 pcs Mix',
    description: 'Paket lengkap isi Mentai, Original, Keju Lumer, dan Pangsit Goreng + 2 cup saus.',
    packaging_info: 'Box Platter Kraft Besar',
    image_url: '/images/platter-mix.jpg',
    status: 'Pre-Order',
    is_featured: false
  },
  {
    id: 'p6',
    category_id: 'cat-mentai',
    name: 'Mentai Party Cup',
    slug: 'mentai-party-cup',
    price: 38000,
    unit: 'Isi 6 pcs',
    description: 'Porsi puas dimsum mentai torch dengan ekstra saus creamy dan chili oil melimpah.',
    packaging_info: 'Kraft Eco Box Food Grade',
    image_url: '/images/hero-dimsum.jpg',
    status: 'Tersedia',
    is_featured: false
  }
];
