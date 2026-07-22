import { redirect } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/server';
import { isRedirectError } from 'next/dist/client/components/redirect';

// ✅ Force dynamic rendering (no cache)
export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

const ADMIN_EMAIL = 'contactmatchabase@gmail.com';

async function handleApprove(formData: FormData) {
  'use server';
  const matchaId = formData.get('matchaId') as string;
  const supabaseAdmin = await createAdminClient();
  const table = supabaseAdmin.from('matchas') as any;
  await table.update({ status: 'approved' }).eq('id', matchaId);
  redirect('/admin/matchas');
}

async function handleReject(formData: FormData) {
  'use server';
  const matchaId = formData.get('matchaId') as string;
  const supabaseAdmin = await createAdminClient();
  const table = supabaseAdmin.from('matchas') as any;
  await table.update({ status: 'rejected' }).eq('id', matchaId);
  redirect('/admin/matchas');
}

export default async function AdminMatchasPage() {
  try {
    const supabase = await createAdminClient();

    // 🔍 Debug: log the user to Vercel function logs
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    console.log('Admin page - user:', user);
    console.log('Admin page - userError:', userError);

    if (!user) {
      // Redirect to login with return URL
      redirect('/login?redirect=/admin/matchas');
    }

    if (user.email !== ADMIN_EMAIL) {
      return <div className="text-center py-20">Access denied. Admins only.</div>;
    }

    const { data: pendingMatchas, error } = await supabase
      .from('matchas')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase error:', error);
      return <div>Error loading pending matchas: {error.message}</div>;
    }

    if (!pendingMatchas || pendingMatchas.length === 0) {
      return (
        <div className="min-h-screen bg-cream py-12">
          <div className="container-custom max-w-6xl">
            <h1 className="text-4xl font-bold text-matcha-dark mb-8">Admin – Pending Matchas</h1>
            <div className="bg-white rounded-2xl shadow-md p-8 text-center">
              <p className="text-gray-600">No pending submissions.</p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-cream py-12">
        <div className="container-custom max-w-6xl">
          <h1 className="text-4xl font-bold text-matcha-dark mb-8">Admin – Pending Matchas</h1>
          <div className="space-y-6">
            {pendingMatchas.map((matcha: any) => (
              <div key={matcha.id} className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-matcha-dark">{matcha.brand_name} – {matcha.product_name}</h2>
                <p className="text-gray-600 mt-2">Submitted by: {matcha.submitted_by}</p>
                <p className="text-sm text-gray-400 mt-1">Status: {matcha.status}</p>
                <div className="mt-4 flex gap-4">
                  <form action={handleApprove}>
                    <input type="hidden" name="matchaId" value={matcha.id} />
                    <button type="submit" className="btn-primary">Approve</button>
                  </form>
                  <form action={handleReject}>
                    <input type="hidden" name="matchaId" value={matcha.id} />
                    <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">Reject</button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  } catch (err) {
    if (isRedirectError(err)) throw err;
    console.error('Admin page error:', err);
    return <div>Error loading admin page: {err instanceof Error ? err.message : 'Unknown error'}</div>;
  }
}