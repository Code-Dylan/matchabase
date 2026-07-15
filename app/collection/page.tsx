import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MatchaCard } from '@/components/matchas/MatchaCard';
import { createClient } from '@/lib/supabase/server';

interface CollectionMatcha {
  id: string;
  slug: string;
  brand_name: string;
  product_name: string;
  image_url: string | null;
  price: number | null;
  package_size: number | null;
  price_per_gram: number | null;
  average_rating: number | null;
  review_count: number;
  cultivars: string[];
  origin_country: string;
  origin_region: string | null;
}

export default async function CollectionPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('user_profiles')
    .select('collection')
    .eq('id', user.id)
    .single();

  const collectionIds: string[] = ((profile as any)?.collection as string[]) || [];

  let matchas: CollectionMatcha[] = [];
  if (collectionIds.length > 0) {
    const { data } = await supabase
      .from('matchas')
      .select('*')
      .in('id', collectionIds)
      .eq('status', 'approved');
    if (data) matchas = data as CollectionMatcha[];
  }

  const pricePerGram = (price: number | null, size: number | null) => {
    if (price && size && size > 0) return price / size;
    return 0;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cream via-white to-cream">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container-custom max-w-7xl">
          <h1 className="text-5xl font-bold text-matcha-dark mb-8">My Collection</h1>
          {matchas.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchas.map((m) => (
                <MatchaCard
                  key={m.id}
                  id={m.id}
                  slug={m.slug}
                  brandName={m.brand_name}
                  productName={m.product_name}
                  imageUrl={m.image_url}
                  priceUsd={m.price}
                  packageSizeG={m.package_size}
                  pricePerGram={pricePerGram(m.price, m.package_size)}
                  averageRating={m.average_rating}
                  reviewCount={m.review_count}
                  cultivars={m.cultivars || []}
                  originCountry={m.origin_country}
                  originRegion={m.origin_region}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl shadow-lg">
              <div className="text-8xl mb-6">📚</div>
              <h2 className="text-2xl font-bold text-matcha-dark mb-4">Your collection is empty</h2>
              <p className="text-gray-600 mb-8">Add matchas to your collection from their detail pages.</p>
              <Link href="/matchas" className="btn-primary">Browse Matchas</Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}