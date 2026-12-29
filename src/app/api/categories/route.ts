import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { mockCategories } from '@/lib/mockData';
import { slugify } from '@/lib/format';

export async function GET() {
  if (supabase) {
    const { data, error } = await supabase.from('categories').select('*').order('name');
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
  }
  return NextResponse.json(mockCategories);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.name) return NextResponse.json({ error: 'Nama kategori wajib diisi' }, { status: 400 });
  const row = { name: body.name, slug: slugify(body.name) };
  if (supabase) {
    const { data, error } = await supabase.from('categories').insert(row).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data, { status: 201 });
  }
  return NextResponse.json({ id: `cat-${Date.now()}`, ...row }, { status: 201 });
}
