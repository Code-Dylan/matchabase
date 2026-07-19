import { createAdminClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from('matchas')
    .select('*')
    .eq('status', 'pending');

  return NextResponse.json({
    count: data?.length || 0,
    data,
    error: error?.message || null
  });
}