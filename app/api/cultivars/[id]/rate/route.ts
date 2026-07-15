import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll() {},
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { umami, sweetness, vegetal, astringency } = body;

  // Validate
  if ([umami, sweetness, vegetal, astringency].some(v => v < 1 || v > 5)) {
    return NextResponse.json({ error: 'Ratings must be between 1 and 5' }, { status: 400 });
  }

  const cultivarId = params.id;

  // Upsert: insert or update if existing
  const { data, error } = await supabase
    .from('cultivar_ratings')
    .upsert(
      {
        cultivar_id: cultivarId,
        user_id: user.id,
        umami,
        sweetness,
        vegetal,
        astringency,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'cultivar_id, user_id' }
    )
    .select();

  if (error) {
    console.error(error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}