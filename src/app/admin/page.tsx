'use client';

import { useState } from 'react';
import { mockCategories, mockProducts, mockSettings } from '@/lib/mockData';
import { formatRupiah } from '@/lib/format';
import { Product } from '@/types';

export default function AdminDashboardPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('admin@dimsumlituhayu.id');
  const [password, setPassword] = useState('lituhayu123');
  const [error, setError] = useState('');
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [storeWa, setStoreWa] = useState(mockSettings.whatsapp_number);
  const [savedNotice, setSavedNotice] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === 'admin@dimsumlituhayu.id' && password === 'lituhayu123') {
      setLoggedIn(true);
      setError('');
    } else {
      setError('Email atau kata sandi admin salah.');
    }
  };

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleToggleStatus = (id: string) => {
    setProducts(prev => prev.map(p => (
      p.id === id
        ? { ...p, status: p.status === 'Tersedia' ? 'Pre-Order' : p.status === 'Pre-Order' ? 'Habis' : 'Tersedia' }
        : p
    )));
  };

  if (!loggedIn) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-gray-200 p-7 shadow-sm space-y-5 mt-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-espresso">Login Khusus Admin</h1>
          <p className="text-xs text-gray-500">Halaman ini terpisah dari tampilan katalog pembeli.</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Kata Sandi</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
              required
            />
          </div>
          {error && <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
          <button type="submit" className="w-full py-2.5 rounded-xl bg-espresso hover:bg-black text-white font-semibold text-sm transition">
            Masuk Dashboard Admin
          </button>
        </form>
        <p className="text-[11px] text-center text-gray-500 bg-gray-50 rounded-xl p-2.5">
          Demo: <strong>admin@dimsumlituhayu.id</strong> / <strong>lituhayu123</strong>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-espresso">Ringkasan Katalog</h1>
          <p className="text-xs text-gray-500">Kelola daftar harga resmi Dimsum Lituhayu (@dimsumlituhayu).</p>
        </div>
        <button
          onClick={() => setLoggedIn(false)}
          className="px-4 py-2 rounded-full bg-white border border-gray-300 text-xs font-semibold hover:bg-gray-100"
        >
          Keluar Admin
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Total Menu</p>
          <p className="text-2xl font-bold text-espresso">{products.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Tersedia</p>
          <p className="text-2xl font-bold text-eco">{products.filter(p => p.status === 'Tersedia').length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Kategori</p>
          <p className="text-2xl font-bold text-coral">{mockCategories.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Add-on Chilli Oil</p>
          <p className="text-2xl font-bold text-amber-600">{formatRupiah(mockSettings.chilli_oil_price)}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-end gap-3">
        <div className="flex-1 min-w-0">
          <label className="block text-xs font-semibold text-espresso mb-1">Nomor WhatsApp Toko (awalan 62)</label>
          <input
            type="text"
            value={storeWa}
            onChange={e => setStoreWa(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm"
          />
        </div>
        <button
          onClick={() => setSavedNotice(`Tersimpan (demo): ${storeWa}`)}
          className="px-5 py-2 rounded-xl bg-coral hover:bg-coralDark text-white text-sm font-semibold shrink-0"
        >
          Simpan WA
        </button>
        {savedNotice && <span className="text-xs text-eco font-medium">{savedNotice}</span>}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[600px]">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3">Menu</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Harga</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map(p => (
                <tr key={p.id}>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-espresso">{p.name}</p>
                    <p className="text-xs text-gray-500">{p.unit}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{mockCategories.find(c => c.id === p.category_id)?.name}</td>
                  <td className="px-4 py-3 font-semibold">{formatRupiah(p.price)}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleToggleStatus(p.id)}
                      className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 hover:bg-gray-200"
                    >
                      {p.status}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="px-3 py-1 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-600 hover:text-white transition"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
