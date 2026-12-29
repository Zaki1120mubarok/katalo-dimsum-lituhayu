import Link from 'next/link';
import { Product } from '@/types';
import { formatRupiah } from '@/lib/format';

export default function ProductCard({ product, categoryName }: { product: Product; categoryName: string }) {
  return (
    <article className="bg-white rounded-3xl border border-[#EFE5D6] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <Link href={`/produk/${product.id}`} className="block relative">
        <img src={product.image_url} alt={product.name} className="w-full aspect-[4/3] object-cover" />
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${product.status === 'Tersedia' ? 'bg-ecoSoft text-eco' : 'bg-amber-50 text-amber-700'}`}>
          {product.status}
        </span>
      </Link>
      <div className="p-4 flex-1 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-coral">{categoryName}</span>
          <span className="text-mocha">{product.unit}</span>
        </div>
        <Link href={`/produk/${product.id}`}>
          <h3 className="font-bold text-lg text-espresso hover:text-coral transition">{product.name}</h3>
        </Link>
        <p className="text-xs text-mocha line-clamp-2 flex-1">{product.description}</p>
        <div className="pt-3 border-t border-[#F3EADF] flex items-center justify-between">
          <span className="font-bold text-lg text-espresso">{formatRupiah(product.price)}</span>
          <Link href={`/produk/${product.id}`} className="px-4 py-1.5 rounded-full bg-blush text-coral hover:bg-coral hover:text-white text-xs font-semibold transition">
            Detail &amp; Pesan
          </Link>
        </div>
      </div>
    </article>
  );
}
