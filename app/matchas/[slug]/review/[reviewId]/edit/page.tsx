import { notFound, redirect } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { createClient } from '@/lib/supabase/server';
import { EditReviewForm } from '@/components/reviews/EditReviewForm';

interface PageProps {
  params: {
    slug: string;
    reviewId: string;
  };
}

export default async function EditReviewPage({ params }: PageProps) {
  const supabase = await createClient();

  // Check authentication
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    redirect(`/login?redirect=/matchas/${params.slug}/review/${params.reviewId}/edit`);
  }

  // Fetch the review – cast to any to avoid 'never' type
  const { data: reviewRaw, error } = await supabase
    .from('reviews')
    .select('*, matchas(slug, brand_name, product_name)')
    .eq('id', params.reviewId)
    .single();

  if (error || !reviewRaw) {
    notFound();
  }

  const review = reviewRaw as any;

  // Check if user owns this review
  if (review.user_id !== user.id) {
    redirect(`/matchas/${params.slug}`);
  }

  // Fetch matcha info – cast to any
  const { data: matchaRaw } = await supabase
    .from('matchas')
    .select('id, slug, brand_name, product_name')
    .eq('slug', params.slug)
    .single();

  if (!matchaRaw) {
    notFound();
  }

  const matcha = matchaRaw as any;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-cream py-12">
        <div className="container-custom max-w-3xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-matcha-dark mb-2">
              Edit Your Review
            </h1>
            <p className="text-text-secondary">
              Reviewing: {matcha.brand_name} - {matcha.product_name}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <EditReviewForm 
              review={review}
              matcha={matcha}
              userId={user.id}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}