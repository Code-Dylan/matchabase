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
        getAll() { return cookieStore.getAll(); },
        setAll() {},
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // Check admin email
  const ADMIN_EMAIL = 'your-email@example.com';
  if (user.email !== ADMIN_EMAIL) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json();
  const { id } = body;

  // Get submission
  const { data: submission } = await supabase
    .from('cultivar_submissions')
    .select('*')
    .eq('id', id)
    .single();

  if (!submission) {
    return NextResponse.json({ error: 'Submission not found' }, { status: 404 });
  }

  // Insert into cultivars
  const cultivarId = submission.name.toLowerCase().replace(/\s+/g, '-');
  const { error: insertError } = await supabase
    .from('cultivars')
    .insert({
      id: cultivarId,
      name: submission.name,
      name_japanese: submission.name_japanese,
      tier: submission.tier || 'common',
      rarity: submission.rarity || 'common',
      description: submission.description,
      characteristics: submission.characteristics || [],
      history: submission.history || '',
      best_for: submission.best_for_tags || [],
      color: 'To be added',
      aroma: 'To be added',
    });

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  // Update submission status
  await supabase
    .from('cultivar_submissions')
    .update({ status: 'approved' })
    .eq('id', id);

  return NextResponse.json({ success: true });
}