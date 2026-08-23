import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, nameJapanese, description, source, tier, rarity, characteristics, history, bestForTags, color, aroma } = body;

    if (!name || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const insertData = {
      cultivar_name: name,
      japanese_name: nameJapanese || null,
      description,
      source_url: source || null,
      tier: tier || 'common',
      rarity: rarity || 'common',
      characteristics: characteristics || [],
      history: history || '',
      best_for_tags: bestForTags || [],
      color: color || null,
      aroma: aroma || null,
      submitted_by: user.id,
      status: 'pending',
    };

    const table = supabase.from('cultivar_submissions') as any;
    const { data, error } = await table.insert(insertData).select();

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json({ error: 'Database error: ' + error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error('API error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}