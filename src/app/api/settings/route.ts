import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { mockSettings } from '@/lib/mockData';

export async function GET() {
  if (supabase) {
    const { data, error } = await supabase.from('store_settings').select('*').eq('id', 1).single();
    if (error) return NextResponse.json(mockSettings);
    return NextResponse.json(data);
  }
  return NextResponse.json(mockSettings);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  if (supabase) {
    const { data, error } = await supabase.from('store_settings').upsert({ id: 1, ...body }).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
  }
  return NextResponse.json({ id: 1, ...body });
}
