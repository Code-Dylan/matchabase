import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Star, Calendar, Award, MessageSquare } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ReviewCard } from '@/components/reviews/ReviewCard';
import { createClient } from '@/lib/supabase/server';
import { DottedBackground } from '@/components/effects/DottedBackground';

interface PageProps {
  params: {
    username: string;
  };
}

export default async function UserProfilePage({ params }: PageProps) {
  const supabase = await createClient();

  // Get current user
  const { data: { user: currentUser } } = await supabase.auth.getUser();

  // Fetch user profile – cast to any to avoid 'never' type
  const { data: profileRaw, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('username', params.username)
    .single();

  if (error || !profileRaw) {
    notFound();
  }

  const profile = profileRaw as any;

  // Fetch user's reviews with matcha data – cast to any[]
  const { data: reviewsData } = await supabase
    .from('reviews')
    .select('*')
    .eq('user_id', profile.id)
    .order('created_at', { ascending: false });

  const reviewsRaw = (reviewsData as any[]) || [];

  // Get matcha IDs from reviews
  const matchaIds = reviewsRaw.map((r: any) => r.matcha_id).filter(Boolean) || [];

  // Fetch matcha data separately
  const { data: matchasData } = await supabase
    .from('matchas')
    .select('*')
    .in('id', matchaIds);

  const matchas = (matchasData as any[]) || [];

  // Combine reviews with matcha data manually
  const reviews = reviewsRaw.map((review: any) => ({
    ...review,
    matchas: matchas.find((m: any) => m.id === review.matcha_id) || null,
    user_profiles: profile
  }));

  // Calculate stats
  const totalReviews = reviews.length;
  const averageRating = reviews.length > 0
    ? reviews.reduce((acc: number, r: any) => acc + (r.overall_rating || 0), 0) / reviews.length
    : 0;

  const joinDate = new Date(profile.created_at).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  const isOwnProfile = currentUser?.id === profile.id;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cream via-white to-cream">
      <Navbar />

      <main className="flex-1 py-12 relative overflow-hidden">
        <DottedBackground />
        
        <div className="container-custom max-w-5xl relative z-10">
          {/* Profile Header */}
          <div className="content-box bg-gradient-to-br from-white via-white to-matcha-light/10 rounded-3xl shadow-xl p-8 md:p-12 mb-8 border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-matcha/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-matcha to-green-600 rounded-3xl flex items-center justify-center text-white text-5xl font-bold shadow-lg shadow-matcha/30">
                    {profile.username.charAt(0).toUpperCase()}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-4xl md:text-5xl font-bold text-matcha-dark mb-3">
                    {profile.username}
                  </h1>
                  
                  {profile.bio && (
                    <p className="text-xl text-gray-600 mb-6 max-w-2xl">
                      {profile.bio}
                    </p>
                  )}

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
                      <Link
                        href="/settings"
                        className="btn-secondary inline-flex items-center gap-2"
                      >
                        Edit Profile
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: MessageSquare,
                label: 'Reviews',
                value: totalReviews,
                color: 'bg-blue-100 text-blue-600',
                delay: '0ms'
              },
              {
                icon: Star,
                label: 'Avg Rating',
                value: averageRating > 0 ? averageRating.toFixed(1) : 'N/A',
                color: 'bg-gold/20 text-gold',
                delay: '100ms'
              },
              {
                icon: Award,
                label: 'Contributions',
                value: totalReviews,
                color: 'bg-matcha/20 text-matcha',
                delay: '200ms'
              }
            ].map((stat) => (
              <div
                key={stat.label}
                className="content-box bg-white rounded-2xl shadow-lg p-6 border border-gray-100
                         hover:shadow-xl hover:-translate-y-1 transition-all duration-300
                         animate-fadeInUp"
                style={{ animationDelay: stat.delay }}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 ${stat.color} rounded-xl mb-4`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-matcha-dark mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Reviews Section */}
          <div className="content-box bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-matcha-dark mb-2">
                  Reviews
                </h2>
                <p className="text-gray-600">
                  {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'} from {profile.username}
                </p>
              </div>
            </div>

            {reviews.length > 0 ? (
              <div className="space-y-6">
                {reviews.map((review: any, index: number) => (
                  <div 
                    key={review.id}
                    className="animate-fadeInUp"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {review.matchas && (
                      <div className="mb-4 pb-4 border-b border-gray-100">
                        <Link
                          href={`/matchas/${review.matchas.slug}`}
                          className="group inline-flex items-center gap-3 hover:bg-matcha-light/20 p-3 -m-3 rounded-xl transition-all"
                        >
                          <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                            {review.matchas.image_url ? (
                              <img
                                src={review.matchas.image_url}
                                alt={review.matchas.product_name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-2xl">
                                🍵
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-matcha-dark group-hover:text-matcha transition-colors">
                              {review.matchas.brand_name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {review.matchas.product_name}
                            </p>
                          </div>
                        </Link>
                      </div>
                    )}
                    {/* ✅ Removed showMatchaInfo prop */}
                    <ReviewCard
                      review={review}
                      matchaSlug={review.matchas?.slug || ''}
                      currentUserId={currentUser?.id}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-8xl mb-6 animate-float">📝</div>
                <h3 className="text-2xl font-bold text-matcha-dark mb-4">
                  No reviews yet
                </h3>
                <p className="text-xl text-gray-600 max-w-md mx-auto">
                  {isOwnProfile
                    ? "You haven't written any reviews yet. Start reviewing matchas to share your experiences!"
                    : `${profile.username} hasn't written any reviews yet.`}
                </p>
                {isOwnProfile && (
                  <Link
                    href="/matchas"
                    className="btn-primary text-lg px-8 py-4 shadow-xl inline-block mt-8"
                  >
                    Browse Matchas
                  </Link>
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