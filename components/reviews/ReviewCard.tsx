'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Star, Edit, ThumbsUp } from 'lucide-react';
import { DeleteReviewButton } from './DeleteReviewButton';

interface ReviewCardProps {
  review: any;
  matchaSlug: string;
  currentUserId?: string;
}

export function ReviewCard({ review, matchaSlug, currentUserId }: ReviewCardProps) {
  const router = useRouter();
  const isOwnReview = currentUserId && review.user_id === currentUserId;

  // Helpful votes state
  const [helpfulCount, setHelpfulCount] = useState<number>(review.helpful_votes || 0);
  const [userVote, setUserVote] = useState<string | null>(null);
  const [voting, setVoting] = useState<boolean>(false);

  // Optional: check if user already voted
  useEffect(() => {
    if (!currentUserId) return;
    async function fetchUserVote() {
      try {
        const res = await fetch(`/api/reviews/${review.id}/vote/check`);
        if (res.ok) {
          const data = await res.json();
          if (data.voteType) setUserVote(data.voteType);
        }
      } catch (err) {
        // Silent fail
      }
    }
    fetchUserVote();
  }, [currentUserId, review.id]);

  async function handleHelpfulClick() {
    if (!currentUserId) {
      router.push('/login');
      return;
    }
    setVoting(true);
    try {
      const res = await fetch(`/api/reviews/${review.id}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voteType: 'helpful' }),
      });
      const data = await res.json();
      if (data.voteRemoved) {
        setHelpfulCount((prev: number) => prev - 1);
        setUserVote(null);
      } else if (data.voteAdded) {
        setHelpfulCount((prev: number) => prev + 1);
        setUserVote('helpful');
      }
    } catch (err) {
      console.error('Vote error:', err);
    } finally {
      setVoting(false);
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-matcha text-white rounded-full flex items-center justify-center font-semibold">
            {review.user_profiles?.display_name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <p className="font-semibold text-matcha-dark">
              {review.user_profiles?.display_name || 'Anonymous'}
            </p>
            <p className="text-sm text-text-secondary">
              {new Date(review.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
              {review.updated_at !== review.created_at && ' (edited)'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <Star className="h-5 w-5 fill-gold text-gold" />
          <span className="font-bold text-lg text-matcha-dark">
            {review.overall_rating}.0
          </span>
        </div>
      </div>

      {review.review_title && (
        <h3 className="text-lg font-semibold text-matcha-dark mb-2">
          {review.review_title}
        </h3>
      )}
      <p className="text-text-primary mb-4 whitespace-pre-wrap">
        {review.review_text}
      </p>

      {(review.umami_rating > 3 || review.sweetness_rating > 3 || review.vegetal_rating > 3) && (
        <div className="flex flex-wrap gap-2 mb-4">
          {review.umami_rating > 3 && (
            <span className="px-2 py-1 bg-matcha-light text-matcha text-xs rounded-full">
              High Umami
            </span>
          )}
          {review.sweetness_rating > 3 && (
            <span className="px-2 py-1 bg-matcha-light text-matcha text-xs rounded-full">
              Sweet
            </span>
          )}
          {review.vegetal_rating > 3 && (
            <span className="px-2 py-1 bg-matcha-light text-matcha text-xs rounded-full">
              Vegetal
            </span>
          )}
        </div>
      )}

      {(review.best_for_traditional || review.best_for_lattes || review.best_for_baking) && (
        <div className="flex flex-wrap gap-2 mb-4">
          {review.best_for_traditional && (
            <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
              Best for Traditional
            </span>
          )}
          {review.best_for_lattes && (
            <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
              Best for Lattes
            </span>
          )}
          {review.best_for_baking && (
            <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
              Best for Baking
            </span>
          )}
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleHelpfulClick}
            disabled={voting}
            className="flex items-center space-x-1 text-text-secondary hover:text-matcha transition-colors disabled:opacity-50"
          >
            <ThumbsUp className={`h-4 w-4 ${userVote === 'helpful' ? 'text-matcha fill-matcha' : ''}`} />
            <span className="text-sm">Helpful ({helpfulCount})</span>
          </button>
        </div>

        {isOwnReview && (
          <div className="flex items-center space-x-4">
            <Link
              href={`/matchas/${matchaSlug}/review/${review.id}/edit`}
              className="text-sm text-matcha hover:text-matcha-dark flex items-center gap-1"
            >
              <Edit className="h-4 w-4" />
              Edit
            </Link>
            <DeleteReviewButton reviewId={review.id} matchaSlug={matchaSlug} />
          </div>
        )}
      </div>
    </div>
  );
}