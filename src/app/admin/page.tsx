'use client';

import { useState } from 'react';
import { IMAGE_PRESETS } from '@/lib/mockData';
import { useAppStore } from '@/lib/store';
import { formatRupiah, slugify } from '@/lib/format';
import { OrderRecord, Product, ProductStatus } from '@/types';

export default function AdminDashboardPage() {
  const { state, addProduct, updateProduct, deleteProduct, updateOrderStatus, deleteReview, updateSettings, resetAll } = useAppStore();

  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('admin@dimsumlituhayu.id');
  const [password, setPassword] = useState('lituhayu123');
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'pesanan' | 'menu' | 'pembayaran' | 'ulasan'>('menu');
  const [notice, setNotice] = useState('');

  // Form tambah / edit menu + upload gambar
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pCat, setPCat] = useState('cat-reguler');
  const [pPrice, setPPrice] = useState('15000');
  const [pUnit, setPUnit] = useState('Isi 5 pcs');
  const [pStatus, setPStatus] = useState<ProductStatus>('Tersedia');
  const [pChilliNote, setPChilliNote] = useState('Tersedia opsi tambah chilli oil (+2K/cup)');
  const [pDesc, setPDesc] = useState('');
  const [pImage, setPImage] = useState(IMAGE_PRESETS[0].value);
  const [pFeatured, setPFeatured] = useState(false);

  // Settings local draft
  const [waDraft, setWaDraft] = useState(state.settings.whatsapp_number);
  const [codDraft, setCodDraft] = useState(state.settings.cod_area);
  const [bankDraft, setBankDraft] = useState(state.settings.bank_info);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === 'admin@dimsumlituhayu.id' && password === 'lituhayu123') {
      setLoggedIn(true);
      setError('');
      setWaDraft(state.settings.whatsapp_number);
      setCodDraft(state.settings.cod_area);
      setBankDraft(state.settings.bank_info);
    } else {
      setError('Email atau kata sandi admin salah.');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024 * 2) {
      flash('Ukuran foto maksimal 2MB agar ringan.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const resetMenuForm = () => {
    setEditingId(null);
    setPName('');
    setPCat('cat-reguler');
    setPPrice('15000');
    setPUnit('Isi 5 pcs');
    setPStatus('Tersedia');
    setPChilliNote('Tersedia opsi tambah chilli oil (+2K/cup)');
    setPDesc('');
    setPImage(IMAGE_PRESETS[0].value);
    setPFeatured(false);
  };

  const handleSaveMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) return;
    const item: Product = {
      id: editingId || `p-${Date.now()}`,
      category_id: pCat,
      name: pName.trim(),
      slug: `${slugify(pName)}-${Date.now()}`,
      price: Number(pPrice) || 0,
      unit: pUnit.trim() || '1 porsi',
      description: pDesc.trim() || 'Dimsum fresh homemade Dimsum Lituhayu.',
      packaging_info: 'Kraft Eco Box Food Grade',
      chili_oil_note: pChilliNote.trim(),
      image_url: pImage,
      status: pStatus,
      is_featured: pFeatured
    };
    if (editingId) {
      updateProduct(item);
      flash(`Menu "${item.name}" berhasil diperbarui & tampil di katalog pembeli!`);
    } else {
      addProduct(item);
      flash(`Menu "${item.name}" berhasil ditambahkan & langsung tampil di katalog pembeli!`);
    }
    resetMenuForm();
  };

  const startEditMenu = (p: Product) => {
    setEditingId(p.id);
    setPName(p.name);
    setPCat(p.category_id);
    setPPrice(String(p.price));
    setPUnit(p.unit);
    setPStatus(p.status);
    setPChilliNote(p.chili_oil_note || '');
    setPDesc(p.description);
    setPImage(p.image_url);
    setPFeatured(p.is_featured);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!loggedIn) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-gray-200 p-7 shadow-sm space-y-5 mt-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-espresso">Login Khusus Admin</h1>
          <p className="text-xs text-gray-500">Terpisah dari halaman pembeli, namun terhubung langsung ke katalog &amp; pemesanan.</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm" required />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm" required />
          {error && <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
          <button type="submit" className="w-full py-2.5 rounded-xl bg-espresso hover:bg-black text-white font-semibold text-sm">Masuk Dashboard</button>
        </form>
        <p className="text-[11px] text-center text-gray-500 bg-gray-50 rounded-xl p-2.5">
          Demo: <strong>admin@dimsumlituhayu.id</strong> / <strong>lituhayu123</strong>
        </p>
      </div>
    );
  }

  const totalSalesDone = state.orders.filter(o => o.status === 'Selesai').reduce((s, o) => s + o.total_price, 0);
  const totalSalesAll = state.orders.filter(o => o.status !== 'Batal').reduce((s, o) => s + o.total_price, 0);
  const pendingOrders = state.orders.filter(o => o.status === 'Menunggu Konfirmasi' || o.status === 'Diproses').length;

  return (
    <div className="space-y-6 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-espresso">Panel Kontrol Admin</h1>
          <p className="text-xs text-gray-500">Perubahan menu, gambar, harga, dan pesanan terhubung langsung ke halaman pembeli.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { resetAll(); flash('Data dikembalikan ke awal'); }} className="px-3.5 py-2 rounded-full bg-white border border-gray-300 text-xs font-medium">Reset Data</button>
          <button onClick={() => setLoggedIn(false)} className="px-4 py-2 rounded-full bg-espresso text-white text-xs font-semibold">Keluar</button>
        </div>
      </div>

      {notice && <div className="bg-ecoSoft text-eco border border-eco/20 px-4 py-2.5 rounded-xl text-sm font-semibold">{notice}</div>}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Total Penjualan (Aktif)</p>
          <p className="text-2xl font-bold text-eco">{formatRupiah(totalSalesAll)}</p>
          <p className="text-[11px] text-gray-400">Selesai: {formatRupiah(totalSalesDone)}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Pesanan Perlu Proses</p>
          <p className="text-2xl font-bold text-coral">{pendingOrders}</p>
          <p className="text-[11px] text-gray-400">Dari {state.orders.length} total order</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Total Menu Katalog</p>
          <p className="text-2xl font-bold text-espresso">{state.products.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Ulasan Pembeli</p>
          <p className="text-2xl font-bold text-amber-500">{state.reviews.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'menu', label: 'Tambah & Kelola Menu' },
          { id: 'pesanan', label: `Pemesanan & Penjualan (${state.orders.length})` },
          { id: 'pembayaran', label: 'Pembayaran & COD' },
          { id: 'ulasan', label: `Ulasan (${state.reviews.length})` }
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id as 'pesanan' | 'menu' | 'pembayaran' | 'ulasan')} className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${tab === t.id ? 'bg-espresso text-white' : 'bg-white border border-gray-300 text-gray-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB: TAMBAH & KELOLA MENU + UPLOAD GAMBAR */}
      {tab === 'menu' && (
        <div className="grid lg:grid-cols-12 gap-6 min-w-0">
          <form onSubmit={handleSaveMenu} className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-5 space-y-3.5 h-fit">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg text-espresso">{editingId ? 'Edit Menu' : 'Tambah Menu Baru'}</h2>
              {editingId && <button type="button" onClick={resetMenuForm} className="text-xs text-coral font-semibold">Batal Edit</button>}
            </div>

            <input type="text" required value={pName} onChange={e => setPName(e.target.value)} placeholder="Nama menu (mis. Dimsum Mentai isi 6)" className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm" />

            <div className="grid grid-cols-2 gap-2.5">
              <select value={pCat} onChange={e => setPCat(e.target.value)} className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white">
                {state.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <input type="number" min="500" step="500" required value={pPrice} onChange={e => setPPrice(e.target.value)} placeholder="Harga (Rp)" className="px-3.5 py-2 rounded-xl border border-gray-300 text-sm" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <input type="text" required value={pUnit} onChange={e => setPUnit(e.target.value)} placeholder="Isi (mis. Isi 6 pcs)" className="px-3.5 py-2 rounded-xl border border-gray-300 text-sm" />
              <select value={pStatus} onChange={e => setPStatus(e.target.value as ProductStatus)} className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white">
                <option value="Tersedia">Tersedia</option>
                <option value="Pre-Order">Pre-Order (PO)</option>
                <option value="Habis">Habis</option>
              </select>
            </div>

            {/* Upload Gambar dari HP/Laptop + Preset */}
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-2.5">
              <label className="block text-xs font-semibold text-espresso">Gambar Produk (Upload atau Pilih Preset)</label>
              <div className="flex items-center gap-3">
                <img src={pImage} alt="Preview menu" className="w-16 h-16 rounded-xl object-cover border border-gray-300 shrink-0 bg-white" />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="block w-full text-[11px] text-gray-600 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-coral file:text-white file:font-semibold" />
                  <select value={IMAGE_PRESETS.some(i => i.value === pImage) ? pImage : ''} onChange={e => { if (e.target.value) setPImage(e.target.value); }} className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs bg-white">
                    <option value="">— Atau pilih foto bawaan —</option>
                    {IMAGE_PRESETS.map(i => <option key={i.value} value={i.value}>{i.label}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <input type="text" value={pChilliNote} onChange={e => setPChilliNote(e.target.value)} placeholder="Info Chilli Oil (mis. Belum termasuk chilli oil)" className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm" />
            <textarea rows={2} value={pDesc} onChange={e => setPDesc(e.target.value)} placeholder="Deskripsi singkat menu..." className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm" />

            <label className="inline-flex items-center gap-2 text-xs font-medium text-espresso">
              <input type="checkbox" checked={pFeatured} onChange={e => setPFeatured(e.target.checked)} />
              Tampilkan sebagai Menu Favorit di Beranda Pembeli
            </label>

            <button type="submit" className="w-full py-2.5 rounded-xl bg-coral hover:bg-coralDark text-white font-semibold text-sm">
              {editingId ? 'Simpan Perubahan Menu' : 'Tambah Menu ke Katalog'}
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 overflow-hidden min-w-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left min-w-[540px]">
                <thead className="bg-gray-50 text-xs uppercase text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3">Menu</th>
                    <th className="px-4 py-3">Harga</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {state.products.map(p => (
                    <tr key={p.id}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.image_url} alt={p.name} className="w-11 h-11 rounded-xl object-cover border border-gray-200 shrink-0" />
                          <div>
                            <p className="font-semibold text-espresso">{p.name}</p>
                            <p className="text-[11px] text-gray-500">{p.unit}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold">{formatRupiah(p.price)}</td>
                      <td className="px-4 py-3 text-xs">{p.status}</td>
                      <td className="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                        <button onClick={() => startEditMenu(p)} className="px-2.5 py-1 rounded-lg bg-blush text-coral text-xs font-semibold">Edit</button>
                        <button onClick={() => { deleteProduct(p.id); flash('Menu dihapus dari katalog'); }} className="px-2.5 py-1 rounded-lg bg-red-50 text-red-600 text-xs font-semibold">Hapus</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: PEMESANAN & PENJUALAN */}
      {tab === 'pesanan' && (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left min-w-[700px]">
              <thead className="bg-gray-50 text-xs uppercase text-gray-600 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3">ID &amp; Pembeli</th>
                  <th className="px-4 py-3">Tipe / Area</th>
                  <th className="px-4 py-3">Pembayaran</th>
                  <th className="px-4 py-3">Item Pesanan</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {state.orders.map(o => (
                  <tr key={o.id}>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-espresso">{o.customer_name}</p>
                      <p className="text-[11px] text-gray-500">{o.id} • {o.created_at}</p>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <span className="font-semibold text-coral">{o.order_type}</span> • {o.delivery_method}
                      <p className="text-gray-500">{o.address}</p>
                    </td>
                    <td className="px-4 py-3 text-xs font-medium">{o.payment_method}</td>
                    <td className="px-4 py-3 text-xs">{o.items_summary}</td>
                    <td className="px-4 py-3 font-semibold">{formatRupiah(o.total_price)}</td>
                    <td className="px-4 py-3">
                      <select
                        value={o.status}
                        onChange={e => updateOrderStatus(o.id, e.target.value as OrderRecord['status'])}
                        className="px-2.5 py-1 rounded-lg border border-gray-300 text-xs bg-white"
                      >
                        <option value="Menunggu Konfirmasi">Menunggu Konfirmasi</option>
                        <option value="Diproses">Diproses</option>
                        <option value="Selesai">Selesai</option>
                        <option value="Batal">Batal</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: PEMBAYARAN & COD */}
      {tab === 'pembayaran' && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 max-w-xl space-y-4">
          <h2 className="font-bold text-lg text-espresso">Pengaturan Pembayaran, WA &amp; COD</h2>
          <div>
            <label className="block text-xs font-semibold mb-1">Nomor WhatsApp Admin (awalan 62)</label>
            <input type="text" value={waDraft} onChange={e => setWaDraft(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Area Layanan COD</label>
            <input type="text" value={codDraft} onChange={e => setCodDraft(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Info Pembayaran</label>
            <textarea rows={2} value={bankDraft} onChange={e => setBankDraft(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm" />
          </div>
          <button
            onClick={() => {
              updateSettings({ ...state.settings, whatsapp_number: waDraft, cod_area: codDraft, bank_info: bankDraft });
              flash('Pengaturan berhasil diperbarui dan terhubung ke halaman pembeli!');
            }}
            className="px-5 py-2.5 rounded-xl bg-coral text-white text-sm font-semibold"
          >
            Simpan Pengaturan
          </button>
        </div>
      )}

      {/* TAB: ULASAN */}
      {tab === 'ulasan' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {state.reviews.map(r => (
            <div key={r.id} className="bg-white rounded-2xl border border-gray-200 p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <strong>{r.customer_name}</strong>
                <span className="text-amber-500">{'★'.repeat(r.rating)}</span>
              </div>
              <p className="text-xs text-coral font-semibold">{r.menu_name} • {r.created_at}</p>
              <p className="text-xs text-gray-600">{r.comment}</p>
              <button onClick={() => { deleteReview(r.id); flash('Ulasan dihapus'); }} className="text-[11px] text-red-600 font-semibold hover:underline">Hapus ulasan</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
