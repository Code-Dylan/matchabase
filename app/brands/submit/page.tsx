import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { SubmitBrandForm } from '@/components/brands/SubmitBrandForm';

export default async function SubmitBrandPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?redirect=/brands/submit');
  }

  return (
    <div className="min-h-screen bg-transparent py-12">
      <div className="container-custom max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Submit a Brand</h1>
          <p className="text-white/70">Know a matcha brand that isn't on Matchabase yet? Let us know.</p>
        </div>
        <div className="rounded-2xl p-8 border border-gray-200/50" style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}>
          <SubmitBrandForm userId={user.id} />
        </div>
      </div>
    </div>
  );
}
