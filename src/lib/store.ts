'use client';

import { useEffect, useState } from 'react';
import { AppState, OrderRecord, Product, Review, StoreSettings } from '@/types';
import { DEFAULT_APP_STATE } from '@/lib/mockData';

const STORAGE_KEY = 'dimsum_lituhayu_connected_v4';
const EVENT_NAME = 'dimsum-lituhayu-store-updated';

export function readAppState(): AppState {
  if (typeof window === 'undefined') return DEFAULT_APP_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_STATE;
    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_APP_STATE.settings, ...(parsed.settings || {}) },
      categories: Array.isArray(parsed.categories) && parsed.categories.length ? parsed.categories : DEFAULT_APP_STATE.categories,
      products: Array.isArray(parsed.products) ? parsed.products : DEFAULT_APP_STATE.products,
      orders: Array.isArray(parsed.orders) ? parsed.orders : DEFAULT_APP_STATE.orders,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : DEFAULT_APP_STATE.reviews
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

export function writeAppState(next: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  } catch {
    // ignore storage quota errors
  }
}

export function useAppStore() {
  const [state, setState] = useState<AppState>(DEFAULT_APP_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readAppState());
    setHydrated(true);
    const sync = () => setState(readAppState());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const update = (fn: (prev: AppState) => AppState) => {
    const current = readAppState();
    const next = fn(current);
    writeAppState(next);
    setState(next);
  };

  return {
    state,
    hydrated,
    addProduct: (p: Product) => update(s => ({ ...s, products: [p, ...s.products] })),
    updateProduct: (p: Product) => update(s => ({ ...s, products: s.products.map(x => x.id === p.id ? p : x) })),
    deleteProduct: (id: string) => update(s => ({ ...s, products: s.products.filter(x => x.id !== id) })),
    addOrder: (o: OrderRecord) => update(s => ({ ...s, orders: [o, ...s.orders] })),
    updateOrderStatus: (id: string, status: OrderRecord['status']) =>
      update(s => ({ ...s, orders: s.orders.map(o => o.id === id ? { ...o, status } : o) })),
    addReview: (r: Review) => update(s => ({ ...s, reviews: [r, ...s.reviews] })),
    deleteReview: (id: string) => update(s => ({ ...s, reviews: s.reviews.filter(r => r.id !== id) })),
    updateSettings: (settings: StoreSettings) => update(s => ({ ...s, settings })),
    resetAll: () => {
      writeAppState(DEFAULT_APP_STATE);
      setState(DEFAULT_APP_STATE);
    }
  };
}
