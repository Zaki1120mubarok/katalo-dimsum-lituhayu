import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { mockProducts } from '@/lib/mockData';
import { slugify } from '@/lib/format';

export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams.get('search')?.toLowerCase() || '';
  const category = req.nextUrl.searchParams.get('category') || '';

  if (supabase) {
    let query = supabase.from('products').select('*').order('created_at', { ascending: false });
    if (category && category !== 'all') query = query.eq('category_id', category);
    if (search) query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    const { data, error } = await query;
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
  }

  const filtered = mockProducts.filter(p => {
    const matchCat = !category || category === 'all' || p.category_id === category;
    const matchSearch = !search || p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  return NextResponse.json(filtered);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.name || body.price === undefined) {
    return NextResponse.json({ error: 'Nama dan harga wajib diisi' }, { status: 400 });
  }
  const newItem = { ...body, slug: body.slug || `${slugify(body.name)}-${Date.now()}` };

  if (supabase) {
    const { data, error } = await supabase.from('products').insert(newItem).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data, { status: 201 });
  }

  return NextResponse.json({ id: `p-${Date.now()}`, ...newItem }, { status: 201 });
}
