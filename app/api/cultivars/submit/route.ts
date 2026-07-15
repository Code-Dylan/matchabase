import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {},
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { name, nameJapanese, description, source } = body;

  if (!name || !description) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  // Insert into cultivar_submissions table (must exist in Supabase)
  const { error } = await supabase
    .from('cultivar_submissions')
    .insert({
      name,
      name_japanese: nameJapanese || null,
      description,
      source: source || null,
      submitted_by: user.id,
      status: 'pending',
    });

  if (error) {
    console.error(error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}