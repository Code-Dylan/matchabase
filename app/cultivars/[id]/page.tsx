import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Leaf, Sparkles, Award, Edit } from 'lucide-react';
import { MatchaCard } from '@/components/matchas/MatchaCard';
import { createClient } from '@/lib/supabase/server';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { DeleteCultivarButton } from '@/components/ui/DeleteCultivarButton';

const ADMIN_EMAIL = 'contactmatchabase@gmail.com';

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
    const c = dbData as any;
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

  if (!cultivar) notFound();

  const { data: matchasData } = await supabase
    .from('matchas')
    .select('*')
    .eq('status', 'approved')
    .contains('cultivars', [cultivarId]);

  const matchasList = (matchasData || []).map((m: any) => ({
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
            <Link href="/cultivars" className="inline-flex items-center gap-2 text-[#526B43] hover:text-[#17271C] transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Cultivars</span>
            </Link>
            {isAdmin && (
              <>
                <Link href={`/admin/cultivars/${cultivar.id}/edit`} className="btn-editorial-outline inline-flex items-center gap-2">
                  <Edit className="h-5 w-5" /> Edit (Admin)
                </Link>
                <DeleteCultivarButton cultivarId={cultivar.id} cultivarName={cultivar.name} source={fromDb ? 'cultivars' : 'static'} />
              </>
            )}
          </div>

          <div className="rounded-sm shadow-mb-soft border border-[#D9D2C6] p-8 mb-8" style={{ background: 'var(--mb-paper)' }}>
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-[#E9E1D5] border border-[#D9D2C6] rounded-sm flex items-center justify-center">
                  <Leaf className="h-10 w-10 text-[#526B43]" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-serif text-[#17271C]">{cultivar.name}</h1>
                  <span className="px-3 py-1 bg-[#E9E1D5] text-[#526B43] text-sm font-semibold rounded-sm border border-[#D9D2C6]">
                    {cultivar.tier}
                  </span>
                </div>
                {cultivar.nameJapanese && <p className="text-xl text-[#77766E] mb-4">{cultivar.nameJapanese}</p>}
                <div className="flex flex-wrap gap-4 text-sm mb-4">
                  <span className="px-3 py-1 bg-[#E9E1D5] text-[#77766E] rounded-sm border border-[#D9D2C6]">{cultivar.rarity}</span>
                </div>
                <p className="text-[#29362B] leading-relaxed">{cultivar.description}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="rounded-sm shadow-mb-soft border border-[#D9D2C6] p-6" style={{ background: 'var(--mb-paper)' }}>
              <h2 className="text-xl font-serif text-[#17271C] mb-3 flex items-center gap-2"><Sparkles className="h-5 w-5 text-[#D5A3A5]" /> Color</h2>
              <p className="text-[#29362B]">{cultivar.color || 'Not specified'}</p>
            </div>
            <div className="rounded-sm shadow-mb-soft border border-[#D9D2C6] p-6" style={{ background: 'var(--mb-paper)' }}>
              <h2 className="text-xl font-serif text-[#17271C] mb-3 flex items-center gap-2"><Sparkles className="h-5 w-5 text-[#D5A3A5]" /> Aroma</h2>
              <p className="text-[#29362B]">{cultivar.aroma || 'Not specified'}</p>
            </div>
          </div>

          <div className="rounded-sm shadow-mb-soft border border-[#D9D2C6] p-8 mb-8" style={{ background: 'var(--mb-paper)' }}>
            <h2 className="text-2xl font-serif text-[#17271C] mb-6">Flavor Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(cultivar.flavorProfile).map(([key, value]) => {
                const numValue = value as number;
                return (
                  <div key={key}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[#29362B] font-medium capitalize">{key}</span>
                      <span className="text-[#526B43] font-bold">{numValue}/5</span>
                    </div>
                    {/* ✅ Fixed bar colors */}
                    <div className="w-full bg-[#E9E1D5] rounded-full h-2 border border-[#D9D2C6]">
                      <div className="bg-[#526B43] rounded-full h-full" style={{ width: `${(numValue / 5) * 100}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-sm shadow-mb-soft border border-[#D9D2C6] p-8 mb-8" style={{ background: 'var(--mb-paper)' }}>
            <h2 className="text-2xl font-serif text-[#17271C] mb-4">Characteristics</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {cultivar.characteristics.map((char: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3"><span className="text-[#82936D] mt-1">✓</span><span className="text-[#29362B]">{char}</span></li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm shadow-mb-soft border border-[#D9D2C6] p-8 mb-8" style={{ background: 'var(--mb-paper)' }}>
            <h2 className="text-2xl font-serif text-[#17271C] mb-4">History</h2>
            <p className="text-[#29362B] leading-relaxed">{cultivar.history}</p>
          </div>

          <div className="rounded-sm shadow-mb-soft border border-[#D9D2C6] p-8 mb-8" style={{ background: 'var(--mb-paper)' }}>
            <h2 className="text-2xl font-serif text-[#17271C] mb-4 flex items-center gap-2"><Award className="h-6 w-6 text-[#D5A3A5]" /> Best For</h2>
            <div className="flex flex-wrap gap-2">
              {cultivar.bestFor.map((use: string, idx: number) => (
                <span key={idx} className="px-4 py-2 bg-[#E9E1D5] text-[#526B43] rounded-sm border border-[#D9D2C6] font-medium">{use}</span>
              ))}
            </div>
          </div>

          <div className="rounded-sm shadow-mb-soft border border-[#D9D2C6] p-8" style={{ background: 'var(--mb-paper)' }}>
            <h2 className="text-2xl font-serif text-[#17271C] mb-6">Matchas Using {cultivar.name}</h2>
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
                    imageUrl={matcha.image_url}
                    averageRating={matcha.average_rating}
                    reviewCount={matcha.review_count}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12"><Leaf className="h-16 w-16 text-[#D9D2C6] mx-auto mb-4" /><p className="text-[#77766E]">No matchas using this cultivar yet.</p><Link href="/matchas/add" className="btn-editorial inline-flex mt-4">Add a Matcha</Link></div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
