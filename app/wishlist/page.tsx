import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MatchaCard } from '@/components/matchas/MatchaCard';
import { createClient } from '@/lib/supabase/server';

interface WishlistMatcha {
  id: string;
  slug: string;
  brand_name: string;
  product_name: string;
  image_url: string | null;
  price: number;
  package_size: number;
  price_per_gram: number;
  average_rating: number | null;
  review_count: number;
  cultivars: string[];
  origin_country: string;
  origin_region: string | null;
}

export default async function WishlistPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  // Cast profile to any to avoid TypeScript 'never' error on 'wishlist'
  const { data: profile } = await supabase
    .from('user_profiles')
    .select('wishlist')
    .eq('id', user.id)
    .single();

  const wishlistIds: string[] = ((profile as any)?.wishlist as string[]) || [];

  let matchas: WishlistMatcha[] = [];
  if (wishlistIds.length > 0) {
    const { data, error } = await supabase
      .from('matchas')
      .select('*')
      .in('id', wishlistIds)
      .eq('status', 'approved');

    if (!error && data) {
      matchas = data as WishlistMatcha[];
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cream via-white to-cream">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container-custom max-w-7xl">
          <h1 className="text-5xl font-bold text-matcha-dark mb-8">My Wishlist</h1>
          {matchas.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchas.map((matcha) => (
                <MatchaCard
                  key={matcha.id}
                  id={matcha.id}
                  slug={matcha.slug}
                  brandName={matcha.brand_name}
                  productName={matcha.product_name}
                  imageUrl={matcha.image_url}
                  priceUsd={matcha.price}
                  packageSizeG={matcha.package_size}
                  pricePerGram={matcha.price_per_gram || matcha.price / matcha.package_size}
                  averageRating={matcha.average_rating}
                  reviewCount={matcha.review_count}
                  cultivars={matcha.cultivars || []}
                  originCountry={matcha.origin_country}
                  originRegion={matcha.origin_region}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl shadow-lg">
              <div className="text-8xl mb-6">❤️</div>
              <h2 className="text-2xl font-bold text-matcha-dark mb-4">Your wishlist is empty</h2>
              <p className="text-gray-600 mb-8">Start adding matchas to your wishlist from their detail pages.</p>
              <Link href="/matchas" className="btn-primary">Browse Matchas</Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}