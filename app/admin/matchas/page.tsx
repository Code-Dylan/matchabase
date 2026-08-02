import { redirect } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { deleteMatcha } from '@/app/actions/delete-matcha';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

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

async function handleDelete(formData: FormData) {
  'use server';
  const matchaId = formData.get('matchaId') as string;
  await deleteMatcha(matchaId);
}

export default async function AdminMatchasPage() {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    redirect('/admin/login');
  }

  const supabaseAdmin = await createAdminClient();
  const { data: pendingMatchas, error } = await supabaseAdmin
    .from('matchas')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: false });

  if (error) {
    console.error(error);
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
              <div className="mt-4 flex flex-wrap gap-4">
                <form action={handleApprove}>
                  <input type="hidden" name="matchaId" value={matcha.id} />
                  <button type="submit" className="btn-primary">Approve</button>
                </form>
                <form action={handleReject}>
                  <input type="hidden" name="matchaId" value={matcha.id} />
                  <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">Reject</button>
                </form>
                <Link
                  href={`/admin/matchas/${matcha.id}/edit`}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Edit
                </Link>
                {/* ✅ Delete button with confirmation dialog */}
                <form action={handleDelete} onSubmit={(e) => {
                  if (!confirm(`Are you sure you want to delete "${matcha.brand_name} - ${matcha.product_name}"? This action cannot be undone.`)) {
                    e.preventDefault();
                  }
                }}>
                  <input type="hidden" name="matchaId" value={matcha.id} />
                  <button type="submit" className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800">
                    Delete
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}