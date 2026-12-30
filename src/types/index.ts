export type ProductStatus = 'Tersedia' | 'Pre-Order' | 'Habis';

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

export interface StoreSettings {
  id?: number;
  store_name: string;
  instagram_handle: string;
  whatsapp_number: string;
  tagline: string;
  chilli_oil_price: number;
  open_hours: string;
  address: string;
}
