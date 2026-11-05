import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Edit, Plus } from 'lucide-react';
import { DeleteBrandButton } from '@/components/ui/DeleteBrandButton';
import { approveBrand, rejectBrand } from '@/app/actions/brand';

export const dynamic = 'force-dynamic';

export default async function AdminBrandsPage() {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    redirect('/admin/login');
  }

  const supabaseAdmin = await createAdminClient();

  const { data: pending } = (await supabaseAdmin
    .from('brands')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: false }) as any);

  const { data: approved } = (await supabaseAdmin
    .from('brands')
    .select('*')
    .eq('status', 'approved')
    .order('name', { ascending: true }) as any);

  const { data: rejected } = (await supabaseAdmin
    .from('brands')
    .select('*')
    .eq('status', 'rejected')
    .order('created_at', { ascending: false }) as any);

  return (
    <div className="min-h-screen bg-transparent py-12">
      <div className="container-custom max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-white">Admin – Brands</h1>
          <Link
            href="/admin/brands/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-matcha-dark text-white rounded-xl font-medium hover:bg-matcha-sage transition-colors"
          >
            <Plus className="h-4 w-4" />
            New Brand
          </Link>
        </div>

        {/* Pending */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">
            Pending Approval {pending && pending.length > 0 && <span className="text-sakura">({pending.length})</span>}
          </h2>
          {!pending || pending.length === 0 ? (
            <div className="rounded-2xl p-6 border border-gray-200/50" style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}>
              <p className="text-gray-600">No pending brand submissions.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pending.map((brand: any) => (
                <div key={brand.id} className="rounded-2xl p-6 border border-gray-200/50" style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                      {brand.logo_url ? (
                        <img src={brand.logo_url} alt={brand.name} className="w-full h-full object-contain p-1" />
                      ) : (
                        <span className="text-xl font-bold text-matcha-dark">{brand.name.charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-matcha-dark">{brand.name}</h3>
                      <p className="text-sm text-gray-500">/{brand.slug}</p>
                      {brand.country && <p className="text-sm text-gray-600 mt-1 capitalize">Country: {brand.country}</p>}
                      {brand.description && <p className="text-sm text-gray-700 mt-2">{brand.description}</p>}
                      {brand.website && <p className="text-sm text-matcha mt-1"><a href={brand.website} target="_blank" className="hover:underline">{brand.website}</a></p>}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <form action={async (formData: FormData) => {
                      'use server';
                      await approveBrand(formData.get('id') as string);
                    }}>
                      <input type="hidden" name="id" value={brand.id} />
                      <button type="submit" className="btn-primary">Approve</button>
                    </form>

                    <form action={async (formData: FormData) => {
                      'use server';
                      await rejectBrand(formData.get('id') as string);
                    }}>
                      <input type="hidden" name="id" value={brand.id} />
                      <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">Reject</button>
                    </form>

                    <Link
                      href={`/admin/brands/${brand.id}/edit`}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-1"
                    >
                      <Edit className="h-4 w-4" /> Edit
                    </Link>

                    <DeleteBrandButton brandId={brand.id} brandName={brand.name} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Approved */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">
            Approved {approved && approved.length > 0 && <span className="text-white/60">({approved.length})</span>}
          </h2>
          {!approved || approved.length === 0 ? (
            <div className="rounded-2xl p-6 border border-gray-200/50" style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}>
              <p className="text-gray-600">No approved brands yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {approved.map((brand: any) => (
                <div key={brand.id} className="rounded-2xl p-5 border border-gray-200/50" style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                      {brand.logo_url ? (
                        <img src={brand.logo_url} alt={brand.name} className="w-full h-full object-contain p-1" />
                      ) : (
                        <span className="text-lg font-bold text-matcha-dark">{brand.name.charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-matcha-dark truncate">{brand.name}</h3>
                      <p className="text-xs text-gray-500 truncate">/{brand.slug}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Link
                      href={`/brands/${brand.slug}`}
                      className="text-xs px-2 py-1 bg-white border border-gray-200 rounded text-gray-700 hover:bg-gray-50"
                    >
                      View
                    </Link>
                    <Link
                      href={`/admin/brands/${brand.id}/edit`}
                      className="text-xs px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Edit
                    </Link>
                    <DeleteBrandButton brandId={brand.id} brandName={brand.name} compact />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Rejected */}
        {rejected && rejected.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">
              Rejected <span className="text-white/60">({rejected.length})</span>
            </h2>
            <div className="space-y-2">
              {rejected.map((brand: any) => (
                <div key={brand.id} className="rounded-xl p-4 border border-gray-200/50 flex items-center justify-between" style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}>
                  <div>
                    <h3 className="font-bold text-matcha-dark">{brand.name}</h3>
                    <p className="text-xs text-gray-500">/{brand.slug}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/brands/${brand.id}/edit`} className="text-xs px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">Edit</Link>
                    <DeleteBrandButton brandId={brand.id} brandName={brand.name} compact />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
