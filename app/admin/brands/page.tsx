import { createAdminClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Edit, Plus } from 'lucide-react';
import { DeleteBrandButton } from '@/components/ui/DeleteBrandButton';

export const dynamic = 'force-dynamic';

export default async function AdminBrandsPage() {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    redirect('/admin/login');
  }

  const supabaseAdmin = await createAdminClient();

  // Fetch all brands
  const { data: brands } = (await supabaseAdmin
    .from('brands')
    .select('*')
    .order('name', { ascending: true })) as any;

  return (
    <div className="min-h-screen bg-transparent py-12">
      <div className="container-custom max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-serif text-[#17271C]">Manage Brands</h1>
          <Link
            href="/admin/brands/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#D5A3A5] text-[#17271C] rounded-sm font-medium hover:bg-[#E8C5C5] transition-colors shadow-sm"
          >
            <Plus className="h-4 w-4" />
            New Brand
          </Link>
        </div>

        <div className="rounded-sm border border-[#D9D2C6] bg-[#F8F5EF] overflow-hidden shadow-mb-soft">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#E9E1D5] border-b border-[#D9D2C6] text-[#17271C]">
                <th className="p-4 font-semibold text-sm">Brand Name</th>
                <th className="p-4 font-semibold text-sm">Slug</th>
                <th className="p-4 font-semibold text-sm">Status</th>
                <th className="p-4 font-semibold text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(!brands || brands.length === 0) ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-[#77766E]">No brands found.</td>
                </tr>
              ) : (
                brands.map((brand: any) => (
                  <tr key={brand.id} className="border-b border-[#D9D2C6] last:border-0 hover:bg-[#F3EEE5] transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-sm border border-[#D9D2C6] bg-white flex items-center justify-center overflow-hidden shrink-0">
                          {brand.logo_url ? (
                            <img src={brand.logo_url} alt={brand.name} className="w-full h-full object-contain p-1" />
                          ) : (
                            <span className="font-serif text-[#17271C]">{brand.name.charAt(0)}</span>
                          )}
                        </div>
                        <span className="font-medium text-[#29362B]">{brand.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-[#77766E] font-mono">{brand.slug}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 text-xs rounded-sm font-medium ${
                        brand.status === 'approved' ? 'bg-green-100 text-green-800' :
                        brand.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {brand.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* ✅ Edit Button */}
                        <Link
                          href={`/admin/brands/${brand.id}/edit`}
                          className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-sm transition-colors"
                          title="Edit Brand"
                        >
                          <Edit className="h-5 w-5" />
                        </Link>
                        {/* ✅ Delete Button */}
                        <DeleteBrandButton brandId={brand.id} brandName={brand.name} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
