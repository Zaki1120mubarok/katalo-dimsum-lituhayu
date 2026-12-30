import Link from 'next/link';
import { Product } from '@/types';
import { formatRupiah } from '@/lib/format';

export default function ProductCard({ product, categoryName }: { product: Product; categoryName: string }) {
  const noChilli = (product.chili_oil_note || '').toLowerCase().includes('belum termasuk');
  return (
    <article className="w-full min-w-0 bg-white rounded-3xl border border-[#EFE5D6] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <Link href={`/produk/${product.id}`} className="block relative overflow-hidden">
        <img src={product.image_url} alt={product.name} className="w-full aspect-[4/3] object-cover" />
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${product.status === 'Tersedia' ? 'bg-ecoSoft text-eco' : product.status === 'Pre-Order' ? 'bg-amber-50 text-amber-800' : 'bg-red-50 text-red-600'}`}>
          {product.status === 'Pre-Order' ? 'PO / Pre-Order' : product.status}
        </span>
      </Link>
      <div className="p-4 flex-1 flex flex-col gap-2 min-w-0">
        <div className="flex items-center justify-between gap-2 text-xs min-w-0">
          <span className="font-semibold text-coral truncate">{categoryName}</span>
          <span className="text-mocha shrink-0">{product.unit}</span>
        </div>
        <Link href={`/produk/${product.id}`}>
          <h3 className="font-bold text-lg text-espresso hover:text-coral transition break-words">{product.name}</h3>
        </Link>
        {noChilli && (
          <span className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-medium">
            Belum termasuk chilli oil (+2K/cup)
          </span>
        )}
        <p className="text-xs text-mocha line-clamp-2 flex-1">{product.description}</p>
        <div className="pt-3 border-t border-[#F3EADF] flex items-center justify-between gap-2">
          <span className="font-bold text-lg text-espresso">{formatRupiah(product.price)}</span>
          <Link href={`/produk/${product.id}`} className="px-3.5 py-1.5 rounded-full bg-blush text-coral hover:bg-coral hover:text-white text-xs font-semibold transition whitespace-nowrap">
            Pesan
          </Link>
        </div>
      </div>
    </article>
  );
}
