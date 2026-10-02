import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const supabase = await createClient();

  // ✅ Cast to any to bypass Supabase's incomplete types
  const { data: matcha } = (await supabase
    .from('matchas')
    .select('slug')
    .eq('slug', params.slug)
    .eq('status', 'approved')
    .single()) as any;

  if (!matcha) {
    // Redirect to home if matcha not found
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Redirect to the actual matcha page
  return NextResponse.redirect(new URL(`/matchas/${matcha.slug}`, request.url));
}
