import { AppState } from '@/types';

export const IMAGE_PRESETS = [
  { label: 'Dimsum Mentai (Kraft Box)', value: '/images/dimsum-mentai.jpg' },
  { label: 'Dimsum Ayam Original', value: '/images/dimsum-original.jpg' },
  { label: 'Dimsum Keju Lumer', value: '/images/dimsum-keju.jpg' },
  { label: 'Dimsum Rambutan Goreng', value: '/images/dimsum-rambutan.jpg' },
  { label: 'Platter Mix Besar', value: '/images/platter-mix.jpg' },
  { label: 'Dimsum Kukusan Bambu', value: '/images/hero-dimsum.jpg' }
];

export const DEFAULT_APP_STATE: AppState = {
  settings: {
    store_name: 'Dimsum Lituhayu',
    instagram_handle: '@dimsumlituhayu',
    whatsapp_number: '6281234567890',
    cod_area: 'COD Area Sukaraja & sekitarnya',
    bank_info: 'Tunai COD • Transfer Bank • QRIS / DANA (konfirmasi nomor via WA)',
    tagline: 'Dimsum fresh homemade pilihan isi 3 sampai 16 pcs. Melayani COD Area Sukaraja & Open Pre-Order (PO). Untuk isi 3, 4, 6 belum termasuk chilli oil (+Rp2.000/cup).',
    chilli_oil_price: 2000,
    open_hours: 'Setiap hari, 10.00 - 21.00 WIB',
    address: 'Sukaraja, OKU Timur, Sumatera Selatan',
    maps_link: 'https://www.google.com/maps/search/?api=1&query=Sukaraja+OKU+Timur+Sumatera+Selatan',
    maps_embed: 'https://maps.google.com/maps?q=Sukaraja%20OKU%20Timur%20Sumatera%20Selatan&t=&z=13&ie=UTF8&iwloc=&output=embed'
  },
  categories: [
    { id: 'cat-reguler', name: 'Dimsum Reguler', slug: 'dimsum-reguler' },
    { id: 'cat-ori', name: 'Dimsum Ori', slug: 'dimsum-ori' },
    { id: 'cat-addon', name: 'Tambahan / Saus', slug: 'tambahan-saus' }
  ],
  products: [
    {
      id: 'p-isi-3', category_id: 'cat-reguler', name: 'Dimsum isi 3', slug: 'dimsum-isi-3',
      price: 10000, unit: 'Isi 3 pcs',
      description: 'Porsi pas untuk camilan ringan. Catatan: belum termasuk chilli oil (tambah Rp2.000 / cup).',
      packaging_info: 'Paper Box Food Grade', chili_oil_note: 'Belum termasuk chilli oil',
      image_url: '/images/dimsum-mentai.jpg', status: 'Tersedia', is_featured: false
    },
    {
      id: 'p-isi-4', category_id: 'cat-reguler', name: 'Dimsum isi 4', slug: 'dimsum-isi-4',
      price: 13000, unit: 'Isi 4 pcs',
      description: 'Porsi favorit untuk ngemil santai. Catatan: belum termasuk chilli oil (tambah Rp2.000 / cup).',
      packaging_info: 'Kraft Eco Box Food Grade', chili_oil_note: 'Belum termasuk chilli oil',
      image_url: '/images/dimsum-mentai.jpg', status: 'Tersedia', is_featured: true
    },
    {
      id: 'p-isi-6', category_id: 'cat-reguler', name: 'Dimsum isi 6', slug: 'dimsum-isi-6',
      price: 20000, unit: 'Isi 6 pcs',
      description: 'Porsi kenyang sendiri atau berdua. Catatan: belum termasuk chilli oil (tambah Rp2.000 / cup).',
      packaging_info: 'Kraft Eco Box Food Grade', chili_oil_note: 'Belum termasuk chilli oil',
      image_url: '/images/dimsum-keju.jpg', status: 'Tersedia', is_featured: true
    },
    {
      id: 'p-isi-8', category_id: 'cat-reguler', name: 'Dimsum isi 8', slug: 'dimsum-isi-8',
      price: 25000, unit: 'Isi 8 pcs',
      description: 'Porsi hemat untuk dinikmati bareng teman atau keluarga.',
      packaging_info: 'Kraft Eco Box Food Grade', chili_oil_note: 'Tersedia opsi tambah chilli oil (+2K/cup)',
      image_url: '/images/hero-dimsum.jpg', status: 'Tersedia', is_featured: true
    },
    {
      id: 'p-isi-16', category_id: 'cat-reguler', name: 'Dimsum isi 16', slug: 'dimsum-isi-16',
      price: 55000, unit: 'Isi 16 pcs',
      description: 'Paket besar cocok untuk kumpul keluarga, arisan, atau acara kampus. Bisa Pre-Order (PO).',
      packaging_info: 'Box Platter Kraft Besar', chili_oil_note: 'Tersedia opsi tambah chilli oil (+2K/cup)',
      image_url: '/images/platter-mix.jpg', status: 'Pre-Order', is_featured: false
    },
    {
      id: 'p-ori-5', category_id: 'cat-ori', name: 'Dimsum Ori isi 5', slug: 'dimsum-ori-isi-5',
      price: 15000, unit: 'Isi 5 pcs',
      description: 'Dimsum ayam original lembut dengan cita rasa klasik gurih.',
      packaging_info: 'Paper Box Food Grade', chili_oil_note: 'Tersedia opsi tambah chilli oil (+2K/cup)',
      image_url: '/images/dimsum-original.jpg', status: 'Tersedia', is_featured: false
    },
    {
      id: 'p-ori-8', category_id: 'cat-ori', name: 'Dimsum Ori isi 8', slug: 'dimsum-ori-isi-8',
      price: 25000, unit: 'Isi 8 pcs',
      description: 'Porsi puas dimsum ayam original favorit semua usia.',
      packaging_info: 'Kraft Eco Box Food Grade', chili_oil_note: 'Tersedia opsi tambah chilli oil (+2K/cup)',
      image_url: '/images/dimsum-original.jpg', status: 'Tersedia', is_featured: false
    },
    {
      id: 'p-chilli-oil', category_id: 'cat-addon', name: 'Chilli Oil', slug: 'chilli-oil',
      price: 2000, unit: '1 cup',
      description: 'Tambahan chilli oil pedas gurih racikan rumah. Cocok untuk menu isi 3, 4, 6 maupun varian lainnya.',
      packaging_info: 'Cup Saus Food Grade', chili_oil_note: 'Add-on saus terpisah',
      image_url: '/images/hero-dimsum.jpg', status: 'Tersedia', is_featured: false
    }
  ],
  reviews: [
    { id: 'r1', customer_name: 'Rina', rating: 5, comment: 'Dimsumnya lembut banget dan chilli oil-nya mantap. COD Sukaraja cepat sampai!', menu_name: 'Dimsum isi 8', created_at: '2026-12-20' },
    { id: 'r2', customer_name: 'Deni', rating: 5, comment: 'Pesan PO isi 16 buat kumpul bareng teman, semua suka dan masih hangat.', menu_name: 'Dimsum isi 16', created_at: '2026-12-24' },
    { id: 'r3', customer_name: 'Nadia', rating: 4, comment: 'Harga ramah di kantong, cocok banget buat camilan sore.', menu_name: 'Dimsum Ori isi 5', created_at: '2026-12-27' }
  ],
  orders: [
    {
      id: 'ORD-001', customer_name: 'Rina', order_type: 'Ready', delivery_method: 'COD Area Sukaraja',
      payment_method: 'Tunai (COD)', schedule_note: 'Sore jam 16.00', address: 'Dekat Pasar Sukaraja',
      items_summary: 'Dimsum isi 8 x1', total_price: 25000, status: 'Selesai', created_at: '2026-12-28'
    },
    {
      id: 'ORD-002', customer_name: 'Deni', order_type: 'PO', delivery_method: 'COD Area Sukaraja',
      payment_method: 'QRIS / E-Wallet', schedule_note: 'Jumat jam 15.00', address: 'Jalan Poros Sukaraja',
      items_summary: 'Dimsum isi 16 x1, Chilli Oil x2', total_price: 59000, status: 'Diproses', created_at: '2026-12-29'
    }
  ]
};
