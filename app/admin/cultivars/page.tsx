import { redirect } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { deleteCultivar } from '@/app/actions/delete-cultivar';

export const dynamic = 'force-dynamic';

async function handleApprove(formData: FormData) {
  'use server';
  const id = formData.get('id') as string;
  const supabaseAdmin = await createAdminClient();

  const { data: submissionData } = await supabaseAdmin
    .from('cultivar_submissions')
    .select('*')
    .eq('id', id)
    .single();

  const submission = submissionData as any;
  if (!submission) return;

  const cultivarId = submission.cultivar_name.toLowerCase().replace(/\s+/g, '-');
  const insertData = {
    id: cultivarId,
    name: submission.cultivar_name,
    name_japanese: submission.japanese_name || '',
    tier: submission.tier || 'common',
    rarity: submission.rarity || 'common',
    description: submission.description,
    characteristics: submission.characteristics || [],
    history: submission.history || '',
    best_for: submission.best_for_tags || [],
    color: 'To be added',
    aroma: 'To be added',
  };

  const cultivarsTable = supabaseAdmin.from('cultivars') as any;
  await cultivarsTable.insert(insertData);

  const submissionsTable = supabaseAdmin.from('cultivar_submissions') as any;
  await submissionsTable.update({ status: 'approved' }).eq('id', id);

  redirect('/admin/cultivars');
}

async function handleReject(formData: FormData) {
  'use server';
  const id = formData.get('id') as string;
  const supabaseAdmin = await createAdminClient();
  const submissionsTable = supabaseAdmin.from('cultivar_submissions') as any;
  await submissionsTable.update({ status: 'rejected' }).eq('id', id);
  redirect('/admin/cultivars');
}

async function handleDelete(formData: FormData) {
  'use server';
  const id = formData.get('id') as string;
  const source = formData.get('source') as string || 'cultivars';
  await deleteCultivar(id, source as 'cultivars' | 'submission' | 'static');
}

export default async function AdminCultivarsPage() {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    redirect('/admin/login');
  }

  const supabaseAdmin = await createAdminClient();

  const { data: pendingData, error } = await supabaseAdmin
    .from('cultivar_submissions')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: false });

  if (error) {
    console.error(error);
    return <div>Error loading pending submissions: {error.message}</div>;
  }

  const pending = (pendingData as any[]) || [];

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
                <h2 className="text-2xl font-bold text-matcha-dark">{sub.cultivar_name}</h2>
                {sub.japanese_name && <p className="text-gray-600">{sub.japanese_name}</p>}
                <p className="text-gray-600 mt-2">{sub.description}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Tier: {sub.tier}</span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Rarity: {sub.rarity}</span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Characteristics: {sub.characteristics?.join(', ') || 'None'}</span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Best for: {sub.best_for_tags?.join(', ') || 'None'}</span>
                </div>
                {sub.history && <p className="text-sm text-gray-500 mt-2"><strong>History:</strong> {sub.history}</p>}
                <div className="mt-4 flex flex-wrap gap-4">
                  <form action={handleApprove}>
                    <input type="hidden" name="id" value={sub.id} />
                    <button type="submit" className="btn-primary">Approve</button>
                  </form>
                  <form action={handleReject}>
                    <input type="hidden" name="id" value={sub.id} />
                    <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">Reject</button>
                  </form>
                  <Link
                    href={`/admin/cultivars/${sub.id}/edit`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Edit
                  </Link>
                  {/* ✅ Delete button with confirmation dialog */}
                  <form action={handleDelete} onSubmit={(e) => {
                    if (!confirm(`Are you sure you want to delete "${sub.cultivar_name}"? This action cannot be undone.`)) {
                      e.preventDefault();
                    }
                  }}>
                    <input type="hidden" name="id" value={sub.id} />
                    <input type="hidden" name="source" value="submission" />
                    <button type="submit" className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800">
                      Delete
                    </button>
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