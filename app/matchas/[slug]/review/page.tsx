import { notFound } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ReviewForm } from '@/components/reviews/ReviewForm';
import { Star, AlertCircle, Pen } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { DottedBackground } from '@/components/effects/DottedBackground';

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function WriteReviewPage({ params }: PageProps) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    redirect('/login');
  }

  // Fetch matcha – cast to any to avoid 'never' type
  const { data: matchaRaw, error } = await supabase
    .from('matchas')
    .select('*')
    .eq('slug', params.slug)
    .eq('status', 'approved')
    .single();

  if (error || !matchaRaw) {
    notFound();
  }

  const matcha = matchaRaw as any;

  // Check if user already reviewed this matcha
  const { data: existingReview } = await supabase
    .from('reviews')
    .select('id')
    .eq('matcha_id', matcha.id)
    .eq('user_id', user.id)
    .single();

  if (existingReview) {
    redirect(`/matchas/${params.slug}`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cream via-white to-cream">
      <Navbar />

      <main className="flex-1 py-12 relative overflow-hidden">
        <DottedBackground />
        
        <div className="container-custom max-w-4xl relative z-10">
          <div className="mb-12 text-center animate-fadeInUp">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-gold to-yellow-600 rounded-2xl mb-6 shadow-lg shadow-gold/30">
              <Star className="h-8 w-8 text-white fill-white" />
            </div>
            <h1 className="text-5xl font-bold text-matcha-dark mb-4">
              Write a Review
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Share your experience with{' '}
              <span className="font-semibold text-matcha">
                {matcha.brand_name} {matcha.product_name}
              </span>
            </p>
          </div>

          <div className="content-box bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100 animate-fadeInUp" style={{ animationDelay: '50ms' }}>
            <div className="flex items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden">
                  {matcha.image_url ? (
                    <img
                      src={matcha.image_url}
                      alt={`${matcha.brand_name} ${matcha.product_name}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      🍵
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1">
                <p className="text-sm text-matcha font-semibold mb-1">
                  {matcha.brand_name}
                </p>
                <h3 className="text-2xl font-bold text-matcha-dark mb-2">
                  {matcha.product_name}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>${matcha.price?.toFixed(2) || 'Price varies'}</span>
                  <span>•</span>
                  <span>{matcha.package_size}g</span>
                  <span>•</span>
                  <span className="capitalize">{matcha.origin_country}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="content-box bg-gradient-to-br from-green-50 to-green-50/30 rounded-2xl shadow-lg p-8 mb-8 border-2 border-green-100 animate-fadeInUp" style={{ animationDelay: '100ms' }}>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-green-900 mb-3 flex items-center gap-2">
                  💡 Review Tips
                </h3>
                <ul className="space-y-2 text-green-900">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Be honest and detailed in your assessment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Consider flavor, color, texture, and preparation methods</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Share what makes this matcha unique or memorable</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Your review helps others make informed choices!</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="content-box bg-white rounded-3xl shadow-2xl shadow-matcha/10 border border-gray-100 overflow-hidden animate-fadeInUp" style={{ animationDelay: '200ms' }}>
            <div className="bg-gradient-to-r from-gold/20 to-yellow-100/30 px-8 py-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm">
                  <Pen className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-matcha-dark mb-1">
                    Your Review
                  </h2>
                  <p className="text-gray-600">
                    Rate and describe your experience with this matcha
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12">
              <ReviewForm
                matchaId={matcha.id}
                matchaSlug={params.slug}
                userId={user.id}
              />
            </div>
          </div>

          <div className="mt-8 text-center text-gray-600 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
            <p className="mb-2">Need help with your review?</p>
            <a
              href="/contact"
              className="text-matcha hover:text-matcha-dark font-semibold transition-colors"
            >
              Contact Support →
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}