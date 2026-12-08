import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Star, ExternalLink, ShoppingCart, MapPin, Edit } from 'lucide-react';
import { ReviewCard } from '@/components/reviews/ReviewCard';
import { FlavorProfileDisplay } from '@/components/matchas/FlavorProfileDisplay';
import { ColorProfileDisplay } from '@/components/matchas/ColorProfileDisplay';
import { PowderQualityDisplay } from '@/components/matchas/PowderQualityDisplay';
import { BestForDisplay } from '@/components/matchas/BestForDisplay';
import { AddToCollectionButton } from '@/components/matchas/AddToCollectionButton';
import { CULTIVARS } from '@/lib/constants/cultivars-data';
import { DeleteMatchaButton } from '@/components/ui/DeleteMatchaButton';
import { createClient } from '@/lib/supabase/server';

const ADMIN_EMAIL = 'contactmatchabase@gmail.com';

interface PageProps {
  params: { slug: string };
}

export default async function MatchaDetailPage({ params }: PageProps) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const isAdmin = user?.email === ADMIN_EMAIL;

  // ✅ Added join to fetch brand details (logo and slug)
  const { data: matchaRaw, error } = (await supabase
    .from('matchas')
    .select('*, brand:brands(id, slug, name, logo_url)')
    .eq('slug', params.slug)
    .eq('status', 'approved')
    .single()) as any;

  if (error || !matchaRaw) notFound();
  const matcha = matchaRaw;

  const { data: reviewsData } = await supabase
    .from('reviews')
    .select('*')
    .eq('matcha_id', matcha.id)
    .order('created_at', { ascending: false });

  const reviewsRaw = (reviewsData as any[]) || [];
  const userIds = reviewsRaw.map(r => r.user_id).filter(Boolean);

  let profiles: any[] = [];
  if (userIds.length > 0) {
    const { data } = await supabase
      .from('user_profiles')
      .select('*')
      .in('id', userIds);
    profiles = (data as any[]) || [];
  }

  const reviews = reviewsRaw.map((review: any) => ({
    ...review,
    user_profiles: profiles.find(p => p.id === review.user_id) || null
  }));

  const calculateAverage = (field: string) => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + (r[field] || 0), 0);
    return sum / reviews.length;
  };

  const avgUmami = calculateAverage('umami_rating');
  const avgSweetness = calculateAverage('sweetness_rating');
  const avgVegetal = calculateAverage('vegetal_rating');
  const avgCreaminess = calculateAverage('creaminess_rating');
  const avgAstringency = calculateAverage('astringency_rating');
  const avgBitterness = calculateAverage('bitterness_rating');
  const avgDryPowder = calculateAverage('dry_powder_color');
  const avgWhisked = calculateAverage('whisked_color');
  const avgLatte = calculateAverage('latte_color');
  const avgPowderFineness = calculateAverage('powder_texture_fineness');

  const bestForData = reviews.length > 0 ? [
    { category: 'Traditional Tea', count: reviews.filter(r => r.best_for_traditional).length, percentage: (reviews.filter(r => r.best_for_traditional).length / reviews.length) * 100 },
    { category: 'Usucha (Thin Tea)', count: reviews.filter(r => r.best_for_usucha).length, percentage: (reviews.filter(r => r.best_for_usucha).length / reviews.length) * 100 },
    { category: 'Koicha (Thick Tea)', count: reviews.filter(r => r.best_for_koicha).length, percentage: (reviews.filter(r => r.best_for_koicha).length / reviews.length) * 100 },
    { category: 'Hot Whisked', count: reviews.filter(r => r.best_for_hot_whisked).length, percentage: (reviews.filter(r => r.best_for_hot_whisked).length / reviews.length) * 100 },
    { category: 'Cold Whisked', count: reviews.filter(r => r.best_for_cold_whisked).length, percentage: (reviews.filter(r => r.best_for_cold_whisked).length / reviews.length) * 100 },
    { category: 'Lattes', count: reviews.filter(r => r.best_for_lattes).length, percentage: (reviews.filter(r => r.best_for_lattes).length / reviews.length) * 100 },
    { category: 'Baking', count: reviews.filter(r => r.best_for_baking).length, percentage: (reviews.filter(r => r.best_for_baking).length / reviews.length) * 100 }
  ].filter(item => item.count > 0).sort((a, b) => b.percentage - a.percentage) : [];

  const cultivarData = (matcha.cultivars || []).map((id: string) => CULTIVARS[id]).filter(Boolean);
  const hasPrice = matcha.price !== null && matcha.price > 0 && matcha.package_size !== null && matcha.package_size > 0;
  const pricePerGram = hasPrice ? matcha.price! / matcha.package_size! : 0;

  const harvestDisplay = matcha.harvest && matcha.harvest.length > 0
    ? matcha.harvest.includes('unknown') ? 'Unknown' : matcha.harvest.join(', ')
    : 'Not specified';

  const regionDisplay = matcha.origin_region ? matcha.origin_region.split(', ').filter(Boolean).join(', ') : '';
  
  // ✅ Fallback slug just in case an old matcha doesn't have a brand_id connected yet
  const brandSlug = matcha.brand?.slug || matcha.brand_name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const brandLogo = matcha.brand?.logo_url;

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <main className="flex-1 py-8 relative overflow-hidden">
        <div className="container-custom max-w-6xl relative z-10">
          {/* Main Card */}
          <div className="rounded-sm shadow-mb-soft p-8 md:p-12 mb-8 border border-[#D9D2C6]" style={{ background: 'var(--mb-paper)' }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="order-1">
                <div className="aspect-square bg-[#E9E1D5] rounded-sm overflow-hidden shadow-sm border border-[#D9D2C6]">
                  {matcha.image_url ? (
                    <img src={matcha.image_url} alt={`${matcha.brand_name} ${matcha.product_name}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><span className="text-9xl opacity-50">🍵</span></div>
                  )}
                </div>
              </div>
              <div className="order-2">
                {/* ✅ Brand Link & Logo */}
                <div className="flex items-center gap-3 mb-2">
                  {brandLogo ? (
                    <img src={brandLogo} alt={matcha.brand_name} className="w-10 h-10 rounded-sm object-contain bg-white border border-[#D9D2C6] p-1" />
                  ) : (
                    <div className="w-10 h-10 bg-[#E9E1D5] border border-[#D9D2C6] rounded-sm flex items-center justify-center text-lg font-serif text-[#17271C]">
                      {matcha.brand_name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <Link href={`/brands/${brandSlug}`} className="text-sm text-[#D5A3A5] font-bold tracking-[0.15em] uppercase hover:text-[#B98589] transition-colors">
                    {matcha.brand_name}
                  </Link>
                </div>

                <h1 className="text-5xl font-serif text-[#17271C] mb-4">{matcha.product_name}</h1>
                
                <div className="flex items-center gap-3 mb-8 p-4 bg-[#E9E1D5] rounded-sm">
                  <div className="flex items-center">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className={`h-6 w-6 ${star <= Math.round(matcha.average_rating || 0) ? 'fill-[#D5A3A5] text-[#D5A3A5]' : 'fill-[#F8F5EF] text-[#F8F5EF]'}`} />
                    ))}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-serif text-[#17271C]">{matcha.average_rating?.toFixed(1) || '0.0'}</span>
                    <span className="text-sm text-[#77766E]">({matcha.review_count || 0} {matcha.review_count === 1 ? 'review' : 'reviews'})</span>
                  </div>
                </div>

                {hasPrice ? (
                  <div className="mb-8 p-6 bg-[#E9E1D5] rounded-sm">
                    <div className="text-4xl font-serif text-[#17271C] mb-2">${Number(matcha.price).toFixed(2)}</div>
                    <div className="text-lg text-[#77766E]">{matcha.package_size}g • <span className="font-semibold text-[#526B43]">${pricePerGram.toFixed(2)}/g</span></div>
                  </div>
                ) : (
                  <div className="mb-8 p-6 bg-[#E9E1D5] rounded-sm">
                    <div className="text-3xl font-serif text-[#17271C] mb-2">Price varies</div>
                    <div className="text-lg text-[#77766E]">Check brand website for current pricing</div>
                  </div>
                )}

                <div className="mb-6 flex items-center gap-2 text-[#29362B]">
                  <MapPin className="h-5 w-5 text-[#82936D]" />
                  <span className="text-lg">{regionDisplay}{regionDisplay && ', '}{matcha.origin_country?.charAt(0).toUpperCase() + matcha.origin_country?.slice(1)}</span>
                </div>
                
                {cultivarData.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-semibold text-[#17271C] mb-3 text-lg font-serif">Tea Cultivars</h3>
                    <div className="flex flex-wrap gap-2">
                      {cultivarData.map(cultivar => (
                        <Link key={cultivar.id} href={`/cultivars/${cultivar.id}`} className="px-4 py-2 bg-[#F8F5EF] border border-[#D9D2C6] text-[#526B43] rounded-sm text-sm font-medium hover:bg-[#E9E1D5] transition-all">{cultivar.name}</Link>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex flex-col gap-3 mb-6">
                  {matcha.brand_website_link && <a href={matcha.brand_website_link} target="_blank" rel="noopener noreferrer" className="btn-editorial-outline text-base flex items-center justify-center gap-2"><ExternalLink className="h-5 w-5" /> Visit Brand Website</a>}
                  {matcha.amazon_affiliate_link && <a href={matcha.amazon_affiliate_link} target="_blank" rel="noopener noreferrer" className="btn-editorial text-base flex items-center justify-center gap-2"><ShoppingCart className="h-5 w-5" /> Buy on Amazon</a>}
                </div>
                <div className="flex flex-wrap gap-3 pt-6 border-t border-[#D9D2C6]">
                  <AddToCollectionButton matchaId={matcha.id} type="wishlist" />
                  <AddToCollectionButton matchaId={matcha.id} type="collection" />
                  {isAdmin && (
                    <>
                      <Link href={`/admin/matchas/${matcha.id}/edit`} className="btn-editorial-outline flex items-center gap-2">
                        <Edit className="h-5 w-5" /> Edit (Admin)
                      </Link>
                      <DeleteMatchaButton matchaId={matcha.id} matchaName={`${matcha.brand_name} - ${matcha.product_name}`} />
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Production Details */}
          <div className="rounded-sm shadow-mb-soft p-8 mb-8 border border-[#D9D2C6]" style={{ background: 'var(--mb-paper)' }}>
            <h2 className="text-3xl font-serif text-[#17271C] mb-6">Production Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
              {[
                { label: 'Shade Grown', value: matcha.shade_grown },
                { label: 'Organic', value: matcha.organic_certified },
                { label: 'Grind Type', value: matcha.grind_type?.replace('_', ' ') || 'Unknown' },
                { label: 'Harvest', value: harvestDisplay },
                { label: 'Powder Fineness', value: avgPowderFineness > 0 ? `${avgPowderFineness.toFixed(1)}/5` : 'N/A' }
              ].map(item => (
                <div key={item.label} className="text-center p-4 rounded-sm bg-[#E9E1D5] border border-[#D9D2C6]">
                  <p className="text-xs uppercase tracking-wider text-[#77766E] mb-2">{item.label}</p>
                  <p className="text-xl font-bold text-[#17271C] capitalize">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Flavor & Color Profiles */}
          {reviews.length > 0 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="rounded-sm shadow-mb-soft p-6 border border-[#D9D2C6]" style={{ background: 'var(--mb-paper)' }}>
                  <FlavorProfileDisplay {...{ avgUmami, avgSweetness, avgVegetal, avgCreaminess, avgAstringency, avgBitterness, reviewCount: reviews.length }} />
                </div>
                <div className="rounded-sm shadow-mb-soft p-6 border border-[#D9D2C6]" style={{ background: 'var(--mb-paper)' }}>
                  <ColorProfileDisplay {...{ avgDryPowder, avgWhisked, avgLatte, reviewCount: reviews.length }} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {avgPowderFineness > 0 && (
                  <div className="rounded-sm shadow-mb-soft p-6 border border-[#D9D2C6]" style={{ background: 'var(--mb-paper)' }}>
                    <PowderQualityDisplay avgFineness={avgPowderFineness} reviewCount={reviews.length} />
                  </div>
                )}
                {bestForData.length > 0 && (
                  <div className="rounded-sm shadow-mb-soft p-6 border border-[#D9D2C6]" style={{ background: 'var(--mb-paper)' }}>
                    <BestForDisplay bestForData={bestForData} reviewCount={reviews.length} />
                  </div>
                )}
              </div>
            </>
          )}

          {/* Reviews Section */}
          <div className="rounded-sm shadow-mb-soft p-8 border border-[#D9D2C6]" style={{ background: 'var(--mb-paper)' }}>
            <div className="flex items-center justify-between mb-8">
              <div><h2 className="text-3xl font-serif text-[#17271C] mb-2">Community Reviews</h2><p className="text-[#77766E]">{reviews.length} reviews</p></div>
              {user && <Link href={`/matchas/${params.slug}/review`} className="btn-editorial">Write a Review</Link>}
            </div>
            {reviews.length > 0 ? (
              <div className="space-y-6">
                {reviews.map(review => <ReviewCard key={review.id} review={review} matchaSlug={params.slug} currentUserId={user?.id} />)}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-8xl mb-6 animate-float opacity-50">📝</div>
                <h3 className="text-2xl font-serif text-[#17271C] mb-4">No reviews yet</h3>
                <p className="text-xl text-[#77766E] mb-8">Be the first to share your experience!</p>
                {user && <Link href={`/matchas/${params.slug}/review`} className="btn-editorial text-lg px-8 py-4">Write the First Review</Link>}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
