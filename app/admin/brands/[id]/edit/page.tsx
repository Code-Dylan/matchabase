import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { redirect, notFound } from 'next/navigation';
import { EditBrandForm } from '@/components/brands/EditBrandForm';

export const dynamic = 'force-dynamic';

export default async function EditBrandPage({ params }: { params: { id: string } }) {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    redirect(`/admin/login?redirect=/admin/brands/${params.id}/edit`);
  }

  const supabaseAdmin = await createAdminClient();
  const { data: brand, error } = (await supabaseAdmin
    .from('brands')
    .select('*')
    .eq('id', params.id)
    .single()) as any;

  if (error || !brand) notFound();

  return (
    <div className="min-h-screen bg-transparent py-12">
      <div className="container-custom max-w-3xl">
        <h1 className="text-4xl font-bold text-white mb-8">Edit Brand</h1>
        <div className="rounded-2xl p-8 border border-gray-200/50" style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}>
          <EditBrandForm brand={brand} />
        </div>
      </div>
    </div>
  );
}
