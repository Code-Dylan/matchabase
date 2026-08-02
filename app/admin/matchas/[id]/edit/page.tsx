import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { redirect, notFound } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EditMatchaForm } from '@/components/matchas/EditMatchaForm';

export const dynamic = 'force-dynamic';

const ADMIN_EMAIL = 'contactmatchabase@gmail.com';

export default async function EditMatchaPage({ params }: { params: { id: string } }) {
  // ✅ Check admin session cookie
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    // ✅ Pass the redirect URL so admin login goes back here
    redirect(`/admin/login?redirect=/admin/matchas/${params.id}/edit`);
  }

  const supabaseAdmin = await createAdminClient();

  // Fetch the matcha
  const { data: matcha, error } = await supabaseAdmin
    .from('matchas')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !matcha) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl font-bold text-matcha-dark mb-8">Edit Matcha</h1>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <EditMatchaForm matcha={matcha} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}