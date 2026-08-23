import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { redirect, notFound } from 'next/navigation';
import { EditCultivarForm } from '@/components/cultivars/EditCultivarForm';
import { getAllCultivars } from '@/lib/constants/cultivars-data';

export const dynamic = 'force-dynamic';

export default async function EditCultivarPage({ params }: { params: { id: string } }) {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    redirect(`/admin/login?redirect=/admin/cultivars/${params.id}/edit`);
  }

  const supabaseAdmin = await createAdminClient();

  let cultivar: any = null;

  // 1. Try approved cultivars table
  const { data: cultivarData, error: cultivarError } = await supabaseAdmin
    .from('cultivars')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!cultivarError && cultivarData) {
    cultivar = {
      ...(cultivarData as any),
      _source: 'cultivars',
      _status: 'approved',
    };
  } else {
    // 2. Try pending submissions
    const { data: submissionData, error: subError } = await supabaseAdmin
      .from('cultivar_submissions')
      .select('*')
      .eq('id', params.id)
      .single();

    if (!subError && submissionData) {
      const sub = submissionData as any;
      cultivar = {
        id: sub.id,
        name: sub.cultivar_name,
        name_japanese: sub.japanese_name,
        tier: sub.tier,
        rarity: sub.rarity,
        description: sub.description,
        characteristics: sub.characteristics || [],
        history: sub.history || '',
        best_for: sub.best_for_tags || [],
        color: sub.color || 'To be added',
        aroma: sub.aroma || 'To be added',
        _source: 'submission',
        _status: sub.status,
      };
    }
  }

  // 3. Fallback to static list if not found in DB
  if (!cultivar) {
    const staticCultivars = getAllCultivars();
    const staticMatch = staticCultivars.find(c => c.id === params.id);
    if (staticMatch) {
      cultivar = {
        id: staticMatch.id,
        name: staticMatch.name,
        name_japanese: staticMatch.nameJapanese || '',
        tier: staticMatch.tier,
        rarity: staticMatch.rarity,
        description: staticMatch.description,
        characteristics: staticMatch.characteristics || [],
        history: staticMatch.history || '',
        best_for: staticMatch.bestFor || [],
        color: staticMatch.color || '',
        aroma: staticMatch.aroma || '',
        _source: 'static',
        _status: 'approved',
      };
    }
  }

  if (!cultivar) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <main className="flex-1 py-12">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl font-bold text-white mb-8">Edit Cultivar</h1>
          <div
            className="rounded-2xl shadow-lg border border-gray-200/50 p-8"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
            <EditCultivarForm cultivar={cultivar} />
          </div>
        </div>
      </main>
    </div>
  );
}