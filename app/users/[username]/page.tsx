import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Star, Calendar, Award, MessageSquare } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ReviewCard } from '@/components/reviews/ReviewCard';
import { MatchaCard } from '@/components/matchas/MatchaCard';
import { createClient } from '@/lib/supabase/server';
import { PinkBlobs } from '@/components/ui/PinkBlobs';

interface PageProps {
  params: {
    username: string;
  };
}

export default async function UserProfilePage({ params }: PageProps) {
  const supabase = await createClient();

  const { data: { user: currentUser } } = await supabase.auth.getUser();

  const { data: profileRaw, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('username', params.username)
    .single();

  if (error || !profileRaw) {
    notFound();
  }

  const profile = profileRaw as any;

  const { data: reviewsData } = await supabase
    .from('reviews')
    .select('*')
    .eq('user_id', profile.id)
    .order('created_at', { ascending: false });

  const reviewsRaw = (reviewsData as any[]) || [];

  const matchaIds = reviewsRaw.map((r: any) => r.matcha_id).filter(Boolean) || [];
  const { data: matchasData } = await supabase
    .from('matchas')
    .select('*')
    .in('id', matchaIds);

  const matchas = (matchasData as any[]) || [];

  const reviews = reviewsRaw.map((review: any) => ({
    ...review,
    matchas: matchas.find((m: any) => m.id === review.matcha_id) || null,
    user_profiles: profile
  }));

  const collectionIds: string[] = profile.collection || [];
  let collectionMatchas: any[] = [];
  if (collectionIds.length > 0) {
    const { data } = await supabase
      .from('matchas')
      .select('*')
      .in('id', collectionIds)
      .eq('status', 'approved');
    if (data) collectionMatchas = data;
  }

  const totalReviews = reviews.length;
  const averageRating = reviews.length > 0
    ? reviews.reduce((acc: number, r: any) => acc + (r.overall_rating || 0), 0) / reviews.length
    : 0;

  const joinDate = new Date(profile.created_at).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  const isOwnProfile = currentUser?.id === profile.id;

  const pricePerGram = (price: number | null, size: number | null) => {
    if (price && size && size > 0) return price / size;
    return 0;
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <Navbar />
      <main className="flex-1 py-12 relative overflow-hidden">
        <div className="container-custom max-w-5xl relative z-10">
          {/* ============================================
              PROFILE HEADER – with pink blobs behind
              ============================================ */}
          <div className="relative mb-8">
            <PinkBlobs />
            <div className="relative z-10 content-box bg-gradient-to-br from-white via-white to-matcha-light/10 rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-matcha/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 bg-gradient-to-br from-matcha to-green-600 rounded-3xl flex items-center justify-center text-white text-5xl font-bold shadow-lg shadow-matcha/30">
                      {profile.username.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-bold text-matcha-dark mb-3">
                      {profile.username}
                    </h1>
                    {profile.bio && <p className="text-xl text-gray-600 mb-6 max-w-2xl">{profile.bio}</p>}
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-matcha" />
                        <span>Joined {joinDate}</span>
                      </div>
                      {profile.location && (
                        <div className="flex items-center gap-2">
                          <span>📍</span>
                          <span>{profile.location}</span>
                        </div>
                      )}
                    </div>
                    {isOwnProfile && (
                      <div className="mt-6">
                        <Link href="/settings" className="btn-secondary inline-flex items-center gap-2">
                          Edit Profile
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards – no blobs, keep clean */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {[
              { icon: MessageSquare, label: 'Reviews', value: totalReviews, color: 'bg-blue-100 text-blue-600' },
              { icon: Star, label: 'Avg Rating', value: averageRating > 0 ? averageRating.toFixed(1) : 'N/A', color: 'bg-gold/20 text-gold' },
              { icon: Award, label: 'Contributions', value: totalReviews, color: 'bg-matcha/20 text-matcha' }
            ].map((stat, idx) => (
              <div key={stat.label} className="content-box bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`inline-flex items-center justify-center w-12 h-12 ${stat.color} rounded-xl mb-4`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-matcha-dark mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Reviews Section – no blobs */}
          <div className="content-box bg-white rounded-2xl shadow-lg p-8 border border-gray-100 mb-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-matcha-dark mb-2">Reviews</h2>
                <p className="text-gray-600">{totalReviews} {totalReviews === 1 ? 'review' : 'reviews'} from {profile.username}</p>
              </div>
            </div>
            {reviews.length > 0 ? (
              <div className="space-y-6">
                {reviews.map((review: any, index: number) => (
                  <div key={review.id}>
                    {review.matchas && (
                      <div className="mb-4 pb-4 border-b border-gray-100">
                        <Link href={`/matchas/${review.matchas.slug}`} className="group inline-flex items-center gap-3 hover:bg-matcha-light/20 p-3 -m-3 rounded-xl transition-all">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                            {review.matchas.image_url ? (
                              <img src={review.matchas.image_url} alt={review.matchas.product_name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-2xl">🍵</div>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-matcha-dark group-hover:text-matcha transition-colors">{review.matchas.brand_name}</p>
                            <p className="text-sm text-gray-600">{review.matchas.product_name}</p>
                          </div>
                        </Link>
                      </div>
                    )}
                    <ReviewCard review={review} matchaSlug={review.matchas?.slug || ''} currentUserId={currentUser?.id} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-8xl mb-6 animate-float">📝</div>
                <h3 className="text-2xl font-bold text-matcha-dark mb-4">No reviews yet</h3>
                <p className="text-xl text-gray-600 max-w-md mx-auto">
                  {isOwnProfile ? "You haven't written any reviews yet." : `${profile.username} hasn't written any reviews yet.`}
                </p>
              </div>
            )}
          </div>

          {/* Collection Section – no blobs */}
          <div className="content-box bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-matcha-dark mb-6">Collection</h2>
            {collectionMatchas.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {collectionMatchas.map((m) => (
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
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📚</div>
                <p className="text-gray-600">
                  {isOwnProfile ? "You haven't added anything to your collection yet." : `${profile.username} has no matchas in their collection yet.`}
                </p>
                {isOwnProfile && (
                  <Link href="/matchas" className="btn-primary mt-4 inline-block">Browse Matchas</Link>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}