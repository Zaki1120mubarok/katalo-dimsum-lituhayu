export type ProductStatus = 'Tersedia' | 'Pre-Order' | 'Habis';
export type OrderStatus = 'Menunggu Konfirmasi' | 'Diproses' | 'Selesai' | 'Batal';

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  price: number;
  unit: string;
  description: string;
  packaging_info: string;
  chili_oil_note?: string;
  image_url: string;
  status: ProductStatus;
  is_featured: boolean;
}

export interface Review {
  id: string;
  customer_name: string;
  rating: number;
  comment: string;
  menu_name: string;
  created_at: string;
}

export interface OrderRecord {
  id: string;
  customer_name: string;
  order_type: 'Ready' | 'PO';
  delivery_method: 'COD Area Sukaraja' | 'Ambil di Tempat';
  payment_method: 'Tunai (COD)' | 'Transfer Bank' | 'QRIS / E-Wallet';
  schedule_note: string;
  address: string;
  items_summary: string;
  total_price: number;
  status: OrderStatus;
  created_at: string;
}

export interface StoreSettings {
  store_name: string;
  instagram_handle: string;
  whatsapp_number: string;
  cod_area: string;
  bank_info: string;
  tagline: string;
  chilli_oil_price: number;
  open_hours: string;
  address: string;
  maps_link: string;
  maps_embed: string;
}

export interface AppState {
  settings: StoreSettings;
  categories: Category[];
  products: Product[];
  orders: OrderRecord[];
  reviews: Review[];
}
