import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { mockProducts } from '@/lib/mockData';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  if (supabase) {
    const { data, error } = await supabase.from('products').select('*').eq('id', params.id).single();
    if (error) return NextResponse.json({ error: 'Produk tidak ditemukan' }, { status: 404 });
    return NextResponse.json(data);
  }
  const found = mockProducts.find(p => p.id === params.id);
  if (!found) return NextResponse.json({ error: 'Produk tidak ditemukan' }, { status: 404 });
  return NextResponse.json(found);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json();
  if (supabase) {
    const { data, error } = await supabase.from('products').update(body).eq('id', params.id).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
  }
  return NextResponse.json({ id: params.id, ...body });
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  if (supabase) {
    const { error } = await supabase.from('products').delete().eq('id', params.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ deleted: true });
  }
  return NextResponse.json({ deleted: true, id: params.id });
}
