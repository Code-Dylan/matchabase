import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function QRCodesPage() {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    redirect('/admin/login?redirect=/admin/qr-codes');
  }

  const supabaseAdmin = await createAdminClient();

  // ✅ Cast to any to bypass Supabase's incomplete types
  const { data: matchas } = (await supabaseAdmin
    .from('matchas')
    .select('id, slug, brand_name, product_name, status')
    .eq('status', 'approved')
    .order('brand_name', { ascending: true })) as any;

  return (
    <div className="min-h-screen bg-transparent py-12">
      <div className="container-custom max-w-6xl">
        <h1 className="text-4xl font-bold text-white mb-4">QR Code Manager</h1>
        <p className="text-white/70 mb-8">
          Generate and download QR codes for any matcha. Share these with shops and brands.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(matchas || []).map((matcha: any) => (
            <Link
              key={matcha.id}
              href={`/admin/matchas/${matcha.id}/edit`}
              className="block p-6 rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all"
              style={{
                background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
              }}
            >
              <p className="text-sm text-matcha font-medium mb-1">{matcha.brand_name}</p>
              <p className="text-lg font-bold text-matcha-dark">{matcha.product_name}</p>
              <p className="text-xs text-gray-500 mt-2 font-mono">/q/{matcha.slug}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
