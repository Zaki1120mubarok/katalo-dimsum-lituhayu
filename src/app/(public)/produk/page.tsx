'use client';

import { useMemo, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { useAppStore } from '@/lib/store';

export default function KatalogPage() {
  const { state } = useAppStore();
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.products.filter(p => {
      const matchCat = categoryId === 'all' || p.category_id === categoryId;
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [state.products, search, categoryId]);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 min-w-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 min-w-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-espresso">Menu Dimsum Lituhayu</h1>
          <p className="text-xs sm:text-sm text-mocha mt-1">Isi 3, 4, 6 belum termasuk chilli oil (+Rp2.000/cup) • COD Area Sukaraja &amp; PO.</p>
        </div>
        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Cari dimsum isi 4, ori, chilli oil..."
          className="w-full md:w-80 px-4 py-2.5 rounded-full bg-white border border-[#E4D5C2] focus:border-coral focus:outline-none text-sm"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => setCategoryId('all')} className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${categoryId === 'all' ? 'bg-coral text-white border-coral' : 'bg-white border-[#E4D5C2] text-espresso'}`}>
          Semua ({state.products.length})
        </button>
        {state.categories.map(c => (
          <button key={c.id} onClick={() => setCategoryId(c.id)} className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${categoryId === c.id ? 'bg-coral text-white border-coral' : 'bg-white border-[#E4D5C2] text-espresso'}`}>
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 min-w-0">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} categoryName={state.categories.find(c => c.id === p.category_id)?.name || 'Lainnya'} />
        ))}
      </div>
    </div>
  );
}
