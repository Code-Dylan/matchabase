import { createAdminClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const supabase = await createAdminClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  return NextResponse.json({ user, error: error?.message || null });
}