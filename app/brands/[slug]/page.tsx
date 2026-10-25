import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MapPin, ExternalLink, Star, Calendar } from 'lucide-react';
import { MatchaCard } from '@/components/matchas/MatchaCard';
import { createClient } from '@/lib/supabase/server';

interface PageProps {
  params: { slug: string };
}

export default async function BrandDetailPage({ params }: PageProps) {
  const supabase = await createClient();

  const { data: brand } = (await supabase
    .from('brands')
    .select('*')
    .eq('slug', params.slug)
    .eq('status', 'approved')
    .single()) as any;

  if (!brand) notFound();

  const { data: matchas } = (await supabase
    .from('matchas')
    .select('*')
    .eq('brand_id', brand.id)
    .eq('status', 'approved')
    .order('average_rating', { ascending: false, nullsFirst: false })) as any;

  const matchasList = matchas || [];

  const totalMatchas = matchasList.length;
  const totalReviews = matchasList.reduce((sum: number, m: any) => sum + (m.review_count || 0), 0);
  const avgRating =
    totalReviews > 0
      ? matchasList.reduce((sum: number, m: any) => sum + (m.average_rating || 0) * (m.review_count || 0), 0) / totalReviews
      : 0;

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <main className="flex-1 py-8 md:py-12 relative overflow-hidden">
        <div className="container-custom max-w-6xl relative z-10">
          <div
            className="rounded-3xl shadow-xl p-6 md:p-12 mb-8 border border-gray-100/50"
            style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}
          >
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-white border border-gray-200 flex items-center justify-center overflow-hidden shadow-lg">
                  {brand.logo_url ? (
                    <img src={brand.logo_url} alt={brand.name} className="w-full h-full object-contain p-2" />
                  ) : (
                    <span className="text-4xl md:text-5xl font-bold text-matcha-dark">
                      {brand.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl md:text-5xl font-bold text-matcha-dark mb-3">
                  {brand.name}
                </h1>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-600 mb-4">
                  {brand.country && (
                    <div className="flex items-center gap-1 capitalize">
                      <MapPin className="h-4 w-4 text-matcha" />
                      <span>{brand.country}</span>
                    </div>
                  )}
                  {brand.founded_year && (
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-matcha" />
                      <span>Founded {brand.founded_year}</span>
                    </div>
                  )}
                  {brand.website && (
                    <a
                      href={brand.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-matcha hover:text-matcha-dark transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Website</span>
                    </a>
                  )}
                  {brand.instagram_url && (
                    <a
                      href={brand.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-matcha hover:text-matcha-dark transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                </div>

                {brand.description && (
                  <p className="text-gray-700 leading-relaxed max-w-2xl">{brand.description}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 md:gap-6 mt-8 pt-8 border-t border-gray-200/50">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-matcha-dark">{totalMatchas}</div>
                <div className="text-xs md:text-sm text-gray-600">Matchas</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <Star className="h-5 w-5 md:h-6 md:w-6 fill-gold text-gold" />
                  <span className="text-2xl md:text-3xl font-bold text-matcha-dark">
                    {avgRating > 0 ? avgRating.toFixed(1) : 'N/A'}
                  </span>
                </div>
                <div className="text-xs md:text-sm text-gray-600">Avg Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-matcha-dark">{totalReviews}</div>
                <div className="text-xs md:text-sm text-gray-600">Reviews</div>
              </div>
            </div>
          </div>

          <div
            className="rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100/50"
            style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-matcha-dark">
                Matchas from {brand.name}
              </h2>
            </div>

            {matchasList.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                {matchasList.map((m: any) => {
                  const pricePerGram = m.price_per_gram || (m.price / m.package_size);
                  return (
                    <MatchaCard
                      key={m.id}
                      id={m.id}
                      slug={m.slug}
                      brandName={m.brand_name}
                      productName={m.product_name}
                      imageUrl={m.image_url}
                      priceUsd={Number(m.price)}
                      packageSizeG={Number(m.package_size)}
                      pricePerGram={Number(pricePerGram)}
                      averageRating={m.average_rating}
                      reviewCount={m.review_count}
                      cultivars={m.cultivars || []}
                      originCountry={m.origin_country}
                      originRegion={m.origin_region}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600">No matchas from this brand yet.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
