import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { redirect, notFound } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EditCultivarForm } from '@/components/cultivars/EditCultivarForm';

export const dynamic = 'force-dynamic';

export default async function EditCultivarPage({ params }: { params: { id: string } }) {
  // ✅ Check admin session cookie
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    // ✅ Pass the redirect URL so admin login goes back here
    redirect(`/admin/login?redirect=/admin/cultivars/${params.id}/edit`);
  }

  const supabaseAdmin = await createAdminClient();

  // Try to find in cultivars table (approved)
  let cultivar: any = null;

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
    // Try cultivar_submissions (pending)
    const { data: submissionData, error: subError } = await supabaseAdmin
      .from('cultivar_submissions')
      .select('*')
      .eq('id', params.id)
      .single();

    if (subError || !submissionData) {
      notFound();
    }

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
      color: 'To be added',
      aroma: 'To be added',
      _source: 'submission',
      _status: sub.status,
    };
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl font-bold text-matcha-dark mb-8">Edit Cultivar</h1>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <EditCultivarForm cultivar={cultivar} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}