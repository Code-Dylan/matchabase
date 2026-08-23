import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Leaf, Sparkles, Award, Edit } from 'lucide-react';
import { MatchaCard } from '@/components/matchas/MatchaCard';
import { createClient } from '@/lib/supabase/server';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { DeleteCultivarButton } from '@/components/ui/DeleteCultivarButton';

const ADMIN_EMAIL = 'contactmatchabase@gmail.com';

interface StaticCultivar {
  id: string;
  name: string;
  nameJapanese?: string;
  tier: string;
  rarity: string;
  description: string;
  color: string;
  aroma: string;
  flavorProfile: {
    umami: number;
    sweetness: number;
    vegetal: number;
    astringency: number;
  };
  characteristics: string[];
  history: string;
  bestFor: string[];
}

interface DBCultivar {
  id: string;
  name: string;
  name_japanese: string | null;
  tier: string;
  rarity: string;
  description: string;
  color: string | null;
  aroma: string | null;
  flavor_umami: number;
  flavor_sweetness: number;
  flavor_vegetal: number;
  flavor_astringency: number;
  characteristics: string[];
  history: string | null;
  best_for: string[];
}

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
  image_url: string | null;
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
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const isAdmin = user?.email === ADMIN_EMAIL;

  let cultivar: any = null;
  let fromDb = false;

  const { data: dbData, error: dbError } = await supabase
    .from('cultivars')
    .select('*')
    .eq('id', cultivarId)
    .single();

  if (!dbError && dbData) {
    fromDb = true;
    const c = dbData as DBCultivar;
    cultivar = {
      id: c.id,
      name: c.name,
      nameJapanese: c.name_japanese || '',
      tier: c.tier,
      rarity: c.rarity,
      description: c.description,
      color: c.color || '',
      aroma: c.aroma || '',
      flavorProfile: {
        umami: c.flavor_umami ?? 3,
        sweetness: c.flavor_sweetness ?? 3,
        vegetal: c.flavor_vegetal ?? 3,
        astringency: c.flavor_astringency ?? 3,
      },
      characteristics: c.characteristics || [],
      history: c.history || '',
      bestFor: c.best_for || [],
    };
  } else {
    const staticCultivars = getAllCultivars();
    const match = staticCultivars.find(c => c.id === cultivarId);
    if (match) {
      fromDb = false;
      cultivar = match;
    }
  }

  if (!cultivar) {
    notFound();
  }

  const { data: matchasData, error: matchasError } = await supabase
    .from('matchas')
    .select('*')
    .eq('status', 'approved')
    .contains('cultivars', [cultivarId]);

  if (matchasError) console.error(matchasError);

  // ✅ Include image_url in the mapping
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
    image_url: m.image_url,
    amazon_link: m.amazon_affiliate_link,
    website_link: m.brand_website_link,
    average_rating: m.average_rating,
    review_count: m.review_count
  }));

  const pricePerGram = (priceUsd: number, size: number) => {
    if (priceUsd && size && size > 0) return priceUsd / size;
    return 0;
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent relative">
      <main className="flex-1 py-8 relative z-10">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <Link href="/cultivars" className="inline-flex items-center gap-2 text-matcha hover:text-matcha-dark transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Cultivars</span>
            </Link>
            {isAdmin && (
              <>
                <Link
                  href={`/admin/cultivars/${cultivar.id}/edit`}
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <Edit className="h-5 w-5" /> Edit (Admin)
                </Link>
                <DeleteCultivarButton
                  cultivarId={cultivar.id}
                  cultivarName={cultivar.name}
                  source={fromDb ? 'cultivars' : 'static'}
                />
              </>
            )}
          </div>

          {/* Header – Beige-Pink */}
          <div
            className="rounded-2xl shadow-lg border border-gray-100/50 p-8 mb-8"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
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
            <div
              className="rounded-2xl shadow-lg border border-gray-100/50 p-6"
              style={{
                background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
              }}
            >
              <h2 className="text-xl font-bold text-matcha-dark mb-3 flex items-center gap-2"><Sparkles className="h-5 w-5 text-matcha" /> Color</h2>
              <p className="text-gray-700">{cultivar.color}</p>
            </div>
            <div
              className="rounded-2xl shadow-lg border border-gray-100/50 p-6"
              style={{
                background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
              }}
            >
              <h2 className="text-xl font-bold text-matcha-dark mb-3 flex items-center gap-2"><Sparkles className="h-5 w-5 text-matcha" /> Aroma</h2>
              <p className="text-gray-700">{cultivar.aroma}</p>
            </div>
          </div>

          {/* Flavor Profile */}
          <div
            className="rounded-2xl shadow-lg border border-gray-100/50 p-8 mb-8"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
            <h2 className="text-2xl font-bold text-matcha-dark mb-6">Flavor Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(cultivar.flavorProfile).map(([key, value]) => {
                const numValue = value as number;
                return (
                  <div key={key}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 font-medium capitalize">{key}</span>
                      <span className="text-matcha font-bold">{numValue}/5</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-matcha rounded-full h-2" style={{ width: `${(numValue / 5) * 100}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Characteristics */}
          <div
            className="rounded-2xl shadow-lg border border-gray-100/50 p-8 mb-8"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
            <h2 className="text-2xl font-bold text-matcha-dark mb-4">Characteristics</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {cultivar.characteristics.map((char: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3"><span className="text-matcha mt-1">✓</span><span className="text-gray-700">{char}</span></li>
              ))}
            </ul>
          </div>

          {/* History */}
          <div
            className="rounded-2xl shadow-lg border border-gray-100/50 p-8 mb-8"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
            <h2 className="text-2xl font-bold text-matcha-dark mb-4">History</h2>
            <p className="text-gray-700 leading-relaxed">{cultivar.history}</p>
          </div>

          {/* Best For */}
          <div
            className="rounded-2xl shadow-lg border border-gray-100/50 p-8 mb-8"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
            <h2 className="text-2xl font-bold text-matcha-dark mb-4 flex items-center gap-2"><Award className="h-6 w-6 text-matcha" /> Best For</h2>
            <div className="flex flex-wrap gap-2">
              {cultivar.bestFor.map((use: string, idx: number) => (
                <span key={idx} className="px-4 py-2 bg-matcha/10 text-matcha rounded-full font-medium">{use}</span>
              ))}
            </div>
          </div>

          {/* Matchas Using This Cultivar */}
          <div
            className="rounded-2xl shadow-lg border border-gray-100/50 p-8"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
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
                    imageUrl={matcha.image_url} // ✅ pass imageUrl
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
    </div>
  );
}