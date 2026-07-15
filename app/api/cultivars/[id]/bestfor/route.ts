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
  const { tag } = body;
  if (!tag) {
    return NextResponse.json({ error: 'Tag is required' }, { status: 400 });
  }

  const cultivarId = params.id;

  // Check if the user already voted for this tag
  const { data: existing } = await supabase
    .from('cultivar_bestfor_votes')
    .select('id')
    .eq('cultivar_id', cultivarId)
    .eq('user_id', user.id)
    .eq('tag', tag)
    .single();

  if (existing) {
    // Remove vote (toggle off)
    await supabase
      .from('cultivar_bestfor_votes')
      .delete()
      .eq('cultivar_id', cultivarId)
      .eq('user_id', user.id)
      .eq('tag', tag);
    return NextResponse.json({ success: true, voteRemoved: true });
  } else {
    // Add vote
    await supabase
      .from('cultivar_bestfor_votes')
      .insert({ cultivar_id: cultivarId, user_id: user.id, tag });
    return NextResponse.json({ success: true, voteAdded: true });
  }
}