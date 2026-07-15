import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

const ADMIN_EMAIL = 'your-email@example.com'; // CHANGE THIS

export default async function AdminCultivarsPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  if (user.email !== ADMIN_EMAIL) {
    return <div className="text-center py-20">Access denied. Admins only.</div>;
  }

  const { data: pendingData, error } = await supabase
    .from('cultivar_submissions')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: false });

  if (error) {
    console.error(error);
    return <div>Error loading pending submissions.</div>;
  }

  const pending = (pendingData as any[]) || [];

  async function handleApprove(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    const supabaseAdmin = await createClient();

    const { data: submissionData } = await supabaseAdmin
      .from('cultivar_submissions')
      .select('*')
      .eq('id', id)
      .single();

    const submission = submissionData as any;
    if (!submission) return;

    const cultivarId = submission.name.toLowerCase().replace(/\s+/g, '-');
    const insertData = {
      id: cultivarId,
      name: submission.name,
      name_japanese: submission.name_japanese || '',
      tier: submission.tier || 'common',
      rarity: submission.rarity || 'common',
      description: submission.description,
      characteristics: submission.characteristics || [],
      history: submission.history || '',
      best_for: submission.best_for_tags || [],
      color: 'To be added',
      aroma: 'To be added',
    };

    // ✅ Cast the entire table reference to `any` to bypass TypeScript's `never` error
    const cultivarsTable = supabaseAdmin.from('cultivars') as any;
    await cultivarsTable.insert(insertData);

    const submissionsTable = supabaseAdmin.from('cultivar_submissions') as any;
    await submissionsTable.update({ status: 'approved' }).eq('id', id);

    redirect('/admin/cultivars');
  }

  async function handleReject(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    const supabaseAdmin = await createClient();
    const submissionsTable = supabaseAdmin.from('cultivar_submissions') as any;
    await submissionsTable.update({ status: 'rejected' }).eq('id', id);
    redirect('/admin/cultivars');
  }

  return (
    <div className="min-h-screen bg-cream py-12">
      <div className="container-custom max-w-6xl">
        <h1 className="text-4xl font-bold text-matcha-dark mb-8">Admin – Pending Cultivars</h1>
        {pending.length === 0 ? (
          <p className="text-gray-600">No pending cultivar submissions.</p>
        ) : (
          <div className="space-y-6">
            {pending.map((sub: any) => (
              <div key={sub.id} className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-matcha-dark">{sub.name}</h2>
                {sub.name_japanese && <p className="text-gray-600">{sub.name_japanese}</p>}
                <p className="text-gray-600 mt-2">{sub.description}</p>
                <div className="mt-4 flex gap-4">
                  <form action={handleApprove}>
                    <input type="hidden" name="id" value={sub.id} />
                    <button type="submit" className="btn-primary">Approve</button>
                  </form>
                  <form action={handleReject}>
                    <input type="hidden" name="id" value={sub.id} />
                    <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">Reject</button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}