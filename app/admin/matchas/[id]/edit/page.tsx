import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { redirect, notFound } from 'next/navigation';
import { EditMatchaForm } from '@/components/matchas/EditMatchaForm';
import { QRCodeGenerator } from '@/components/admin/QRCodeGenerator';

export const dynamic = 'force-dynamic';

export default async function EditMatchaPage({ params }: { params: { id: string } }) {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    redirect(`/admin/login?redirect=/admin/matchas/${params.id}/edit`);
  }

  const supabaseAdmin = await createAdminClient();

  // ✅ Cast to any to bypass Supabase's incomplete types
  const { data: matcha, error } = (await supabaseAdmin
    .from('matchas')
    .select('*')
    .eq('id', params.id)
    .single()) as any;

  if (error || !matcha) {
    notFound();
  }

  const matchaName = `${matcha.brand_name} - ${matcha.product_name}`;

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <main className="flex-1 py-12">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl font-bold text-white mb-8">Edit Matcha</h1>

          {/* QR Code Generator */}
          <div className="mb-8">
            <QRCodeGenerator matchaSlug={matcha.slug} matchaName={matchaName} />
          </div>

          <div
            className="rounded-2xl shadow-lg border border-gray-200/50 p-8"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
            <EditMatchaForm matcha={matcha} />
          </div>
        </div>
      </main>
    </div>
  );
}
