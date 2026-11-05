import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { NewBrandForm } from '@/components/brands/NewBrandForm';

export const dynamic = 'force-dynamic';

export default async function NewBrandPage() {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  if (!adminSession || adminSession !== 'true') {
    redirect('/admin/login?redirect=/admin/brands/new');
  }

  return (
    <div className="min-h-screen bg-transparent py-12">
      <div className="container-custom max-w-3xl">
        <h1 className="text-4xl font-bold text-white mb-8">New Brand</h1>
        <div className="rounded-2xl p-8 border border-gray-200/50" style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}>
          <NewBrandForm />
        </div>
      </div>
    </div>
  );
}
