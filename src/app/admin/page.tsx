'use client';

import { useState } from 'react';
import { mockCategories, mockProducts } from '@/lib/mockData';
import { formatRupiah } from '@/lib/format';

export default function AdminDashboardPage() {
  const [products, setProducts] = useState(mockProducts);

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-espresso">Dashboard Admin</h1>
        <p className="text-sm text-mocha">Kelola katalog produk Dimsum Lituhayu. Hubungkan ke endpoint <code>/api/products</code> &amp; Supabase untuk penyimpanan permanen.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#EFE5D6] p-4">
          <p className="text-xs text-mocha">Total Produk</p>
          <p className="text-2xl font-bold text-espresso">{products.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#EFE5D6] p-4">
          <p className="text-xs text-mocha">Tersedia</p>
          <p className="text-2xl font-bold text-eco">{products.filter(p => p.status === 'Tersedia').length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#EFE5D6] p-4">
          <p className="text-xs text-mocha">Kategori</p>
          <p className="text-2xl font-bold text-coral">{mockCategories.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#EFE5D6] p-4">
          <p className="text-xs text-mocha">Unggulan</p>
          <p className="text-2xl font-bold text-amber-600">{products.filter(p => p.is_featured).length}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EFE5D6] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-creamSoft text-xs uppercase text-espresso">
            <tr>
              <th className="px-4 py-3">Produk</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Harga</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EADF]">
            {products.map(p => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-semibold">{p.name}</td>
                <td className="px-4 py-3 text-mocha">{mockCategories.find(c => c.id === p.category_id)?.name}</td>
                <td className="px-4 py-3">{formatRupiah(p.price)}</td>
                <td className="px-4 py-3">{p.status}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => handleDelete(p.id)} className="px-3 py-1 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-600 hover:text-white transition">
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
