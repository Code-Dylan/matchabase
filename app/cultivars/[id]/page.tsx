import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Leaf, Sparkles, Award } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MatchaCard } from '@/components/matchas/MatchaCard';
import { createClient } from '@/lib/supabase/server';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { DottedBackground } from '@/components/effects/DottedBackground';
// ✅ Changed to default imports
import CultivarRatingForm from '@/components/cultivars/CultivarRatingForm';
import BestForVotes from '@/components/cultivars/BestForVotes';

interface Matcha {
  id: string;
  slug: string;
  brand_name: string;
  product_name: string;
  origin_country: string;
  origin_region: string | null;
  price_usd: number;
  package_size_g: number;
  cultivars: string[] | null;
  amazon_link: string | null;
  website_link: string | null;
  average_rating: number | null;
  review_count: number;
}

const tierLabels: Record<string, string> = {
  common: 'Common',
  premium: 'Premium',
  heritage: 'Heritage',
  modern: 'Modern'
};

const rarityLabels: Record<string, string> = {
  'very-common': 'Very Common',
  'common': 'Common',
  'uncommon': 'Uncommon',
  'rare': 'Rare',
  'very-rare': 'Very Rare'
};

export default async function CultivarDetailPage({ params }: { params: { id: string } }) {
  const cultivarId = params.id;
  const cultivars = getAllCultivars();
  const cultivar = cultivars.find((c) => c.id === cultivarId);
  if (!cultivar) notFound();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch matchas
  const { data: matchasData, error } = await supabase
    .from('matchas')
    .select('*')
    .eq('status', 'approved')
    .contains('cultivars', [cultivarId]);

  if (error) console.error(error);

  const matchasList: Matcha[] = (matchasData || []).map((m: any) => ({
    id: m.id,
    slug: m.slug,
    brand_name: m.brand_name,
    product_name: m.product_name,
    origin_country: m.origin_country,
    origin_region: m.origin_region,
    price_usd: m.price,
    package_size_g: m.package_size,
    cultivars: m.cultivars || [],
    amazon_link: m.amazon_affiliate_link,
    website_link: m.brand_website_link,
    average_rating: m.average_rating,
    review_count: m.review_count
  }));

  const pricePerGram = (priceUsd: number, size: number) => {
    if (priceUsd && size && size > 0) return priceUsd / size;
    return 0;
  };

  // Fetch aggregated flavor ratings – cast to any[] to avoid TypeScript errors
  const { data: ratingsData } = await supabase
    .from('cultivar_ratings')
    .select('umami, sweetness, vegetal, astringency')
    .eq('cultivar_id', cultivarId);

  const ratings = (ratingsData as any[]) || [];

  let avgRatings = { umami: 0, sweetness: 0, vegetal: 0, astringency: 0 };
  if (ratings.length > 0) {
    const sums = ratings.reduce((acc: any, r: any) => ({
      umami: acc.umami + r.umami,
      sweetness: acc.sweetness + r.sweetness,
      vegetal: acc.vegetal + r.vegetal,
      astringency: acc.astringency + r.astringency,
    }), { umami: 0, sweetness: 0, vegetal: 0, astringency: 0 });
    avgRatings = {
      umami: sums.umami / ratings.length,
      sweetness: sums.sweetness / ratings.length,
      vegetal: sums.vegetal / ratings.length,
      astringency: sums.astringency / ratings.length,
    };
  }

  // Fetch user's own rating
  let userRating = null;
  if (user) {
    const { data: userRatingData } = await supabase
      .from('cultivar_ratings')
      .select('umami, sweetness, vegetal, astringency')
      .eq('cultivar_id', cultivarId)
      .eq('user_id', user.id)
      .single();
    if (userRatingData) {
      userRating = userRatingData as any;
    }
  }

  // Fetch best-for vote counts – cast to any[]
  const { data: votesData } = await supabase
    .from('cultivar_bestfor_votes')
    .select('tag')
    .eq('cultivar_id', cultivarId);

  const votes = (votesData as any[]) || [];

  const tagCounts: Record<string, number> = {};
  votes.forEach((v: any) => { tagCounts[v.tag] = (tagCounts[v.tag] || 0) + 1; });

  // Sort tags by vote count descending
  const sortedBestFor = [...cultivar.bestFor].sort((a, b) => {
    const countA = tagCounts[a] || 0;
    const countB = tagCounts[b] || 0;
    if (countA !== countB) return countB - countA;
    return a.localeCompare(b);
  });

  // Get user's voted tags
  let userVotedTags: string[] = [];
  if (user) {
    const { data: userVotes } = await supabase
      .from('cultivar_bestfor_votes')
      .select('tag')
      .eq('cultivar_id', cultivarId)
      .eq('user_id', user.id);
    if (userVotes) {
      userVotedTags = (userVotes as any[]).map(v => v.tag);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cream via-white to-cream relative">
      <DottedBackground />
      <Navbar />
      <main className="flex-1 py-8 relative z-10">
        <div className="container-custom max-w-6xl mx-auto">
          <Link href="/cultivars" className="inline-flex items-center gap-2 text-matcha hover:text-matcha-dark transition-colors mb-6">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Cultivars</span>
          </Link>

          {/* Header */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-gradient-to-br from-matcha to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Leaf className="h-10 w-10 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-bold text-matcha-dark">{cultivar.name}</h1>
                  <span className="px-3 py-1 bg-matcha/10 text-matcha text-sm font-semibold rounded-full">
                    {tierLabels[cultivar.tier]}
                  </span>
                </div>
                {cultivar.nameJapanese && <p className="text-xl text-gray-600 mb-4">{cultivar.nameJapanese}</p>}
                <div className="flex flex-wrap gap-4 text-sm mb-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">{rarityLabels[cultivar.rarity]}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{cultivar.description}</p>
              </div>
            </div>
          </div>

          {/* Color & Aroma */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-matcha-dark mb-3 flex items-center gap-2"><Sparkles className="h-5 w-5 text-matcha" /> Color</h2>
              <p className="text-gray-700">{cultivar.color}</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-matcha-dark mb-3 flex items-center gap-2"><Sparkles className="h-5 w-5 text-matcha" /> Aroma</h2>
              <p className="text-gray-700">{cultivar.aroma}</p>
            </div>
          </div>

          {/* Flavor Profile */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-matcha-dark mb-6">Flavor Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(cultivar.flavorProfile).map(([key, value]) => {
                const avg = avgRatings[key as keyof typeof avgRatings] || 0;
                const displayValue = avg > 0 ? avg.toFixed(1) : value;
                const isUserRated = avg > 0;
                return (
                  <div key={key}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 font-medium capitalize">{key}</span>
                      <span className="text-matcha font-bold">
                        {displayValue}/5
                        {isUserRated && <span className="text-xs text-gray-400 ml-1">(avg)</span>}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-matcha rounded-full h-2 transition-all"
                        style={{ width: `${((avg > 0 ? avg : value) / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 pt-8 border-t border-gray-200">
              <CultivarRatingForm
                cultivarId={cultivarId}
                initialRatings={userRating}
                isLoggedIn={!!user}
              />
            </div>
          </div>

          {/* Characteristics */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-matcha-dark mb-4">Characteristics</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {cultivar.characteristics.map((char, idx) => (
                <li key={idx} className="flex items-start gap-3"><span className="text-matcha mt-1">✓</span><span className="text-gray-700">{char}</span></li>
              ))}
            </ul>
          </div>

          {/* History */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-matcha-dark mb-4">History</h2>
            <p className="text-gray-700 leading-relaxed">{cultivar.history}</p>
          </div>

          {/* Best For */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-matcha-dark mb-4 flex items-center gap-2">
              <Award className="h-6 w-6 text-matcha" /> Best For
            </h2>
            <BestForVotes
              cultivarId={cultivarId}
              tags={sortedBestFor}
              voteCounts={tagCounts}
              userVotedTags={userVotedTags}
              isLoggedIn={!!user}
            />
          </div>

          {/* Matchas */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-matcha-dark mb-6">Matchas Using {cultivar.name}</h2>
            {matchasList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchasList.map((matcha) => (
                  <MatchaCard
                    key={matcha.id}
                    id={matcha.id}
                    slug={matcha.slug}
                    brandName={matcha.brand_name}
                    productName={matcha.product_name}
                    originCountry={matcha.origin_country}
                    originRegion={matcha.origin_region}
                    priceUsd={matcha.price_usd}
                    packageSizeG={matcha.package_size_g}
                    pricePerGram={pricePerGram(matcha.price_usd, matcha.package_size_g)}
                    cultivars={matcha.cultivars || []}
                    averageRating={matcha.average_rating}
                    reviewCount={matcha.review_count}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12"><Leaf className="h-16 w-16 text-gray-300 mx-auto mb-4" /><p className="text-gray-600">No matchas using this cultivar yet.</p><Link href="/matchas/add" className="btn-primary inline-flex mt-4">Add a Matcha</Link></div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}