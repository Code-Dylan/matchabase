'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { FlavorRatingSlider } from './FlavorRatingSlider';

interface EditReviewFormProps {
  review: any;
  matcha: {
    id: string;
    slug: string;
    brand_name: string;
    product_name: string;
  };
  userId: string;
}

export function EditReviewForm({ review, matcha, userId }: EditReviewFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form state - pre-populated with existing review data
  const [overallRating, setOverallRating] = useState(review.overall_rating);
  const [reviewTitle, setReviewTitle] = useState(review.review_title);
  const [reviewText, setReviewText] = useState(review.review_text);
  
  // Flavor ratings
  const [umamiRating, setUmamiRating] = useState(review.umami_rating || 3);
  const [sweetnessRating, setSweetnessRating] = useState(review.sweetness_rating || 3);
  const [vegetalRating, setVegetalRating] = useState(review.vegetal_rating || 3);
  const [creaminessRating, setCreaminessRating] = useState(review.creaminess_rating || 3);
  const [astringencyRating, setAstringencyRating] = useState(review.astringency_rating || 3);
  const [bitternessRating, setBitternessRating] = useState(review.bitterness_rating || 3);

  // Color ratings
  const [dryPowderColor, setDryPowderColor] = useState(review.dry_powder_color || 3);
  const [whiskedColor, setWhiskedColor] = useState(review.whisked_color || 3);
  const [latteColor, setLatteColor] = useState(review.latte_color || 3);

  // Powder texture
  const [powderTexture, setPowderTexture] = useState(review.powder_texture_fineness || 3);

  // Best for checkboxes
  const [bestForTraditional, setBestForTraditional] = useState(review.best_for_traditional || false);
  const [bestForLattes, setBestForLattes] = useState(review.best_for_lattes || false);
  const [bestForBaking, setBestForBaking] = useState(review.best_for_baking || false);
  const [bestForKoicha, setBestForKoicha] = useState(review.best_for_koicha || false);
  const [bestForUsucha, setBestForUsucha] = useState(review.best_for_usucha || false);
  const [bestForColdWhisked, setBestForColdWhisked] = useState(review.best_for_cold_whisked || false);
  const [bestForHotWhisked, setBestForHotWhisked] = useState(review.best_for_hot_whisked || false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (overallRating === 0) {
      setError('Please select an overall rating');
      setLoading(false);
      return;
    }

    if (!reviewTitle.trim()) {
      setError('Please enter a review title');
      setLoading(false);
      return;
    }

    if (!reviewText.trim() || reviewText.length < 20) {
      setError('Please write a review (at least 20 characters)');
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();

      // Update review
      const { error: updateError } = await supabase
        .from('reviews')
        .update({
          overall_rating: overallRating,
          review_title: reviewTitle,
          review_text: reviewText,
          umami_rating: umamiRating,
          sweetness_rating: sweetnessRating,
          vegetal_rating: vegetalRating,
          creaminess_rating: creaminessRating,
          astringency_rating: astringencyRating,
          bitterness_rating: bitternessRating,
          dry_powder_color: dryPowderColor,
          whisked_color: whiskedColor,
          latte_color: latteColor,
          powder_texture_fineness: powderTexture,
          best_for_traditional: bestForTraditional,
          best_for_lattes: bestForLattes,
          best_for_baking: bestForBaking,
          best_for_koicha: bestForKoicha,
          best_for_usucha: bestForUsucha,
          best_for_cold_whisked: bestForColdWhisked,
          best_for_hot_whisked: bestForHotWhisked,
          updated_at: new Date().toISOString(),
        })
        .eq('id', review.id)
        .eq('user_id', userId); // Double-check ownership

      if (updateError) {
        throw updateError;
      }

      // Redirect to matcha page
      router.push(`/matchas/${matcha.slug}`);
      router.refresh();
    } catch (err) {
      console.error('Error updating review:', err);
      setError('Failed to update review. Please try again.');
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push(`/matchas/${matcha.slug}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Overall Rating */}
      <div>
        <label className="block text-lg font-semibold text-matcha-dark mb-3">
          Overall Rating *
        </label>
        <div className="flex items-center space-x-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => setOverallRating(rating)}
              className="focus:outline-none transition-transform hover:scale-110"
            >
              <Star
                className={`h-10 w-10 ${
                  rating <= overallRating
                    ? 'fill-gold text-gold'
                    : 'fill-gray-200 text-gray-200'
                }`}
              />
            </button>
          ))}
          {overallRating > 0 && (
            <span className="ml-4 text-xl font-semibold text-matcha-dark">
              {overallRating}.0
            </span>
          )}
        </div>
      </div>

      {/* Review Title */}
      <div>
        <label htmlFor="title" className="block text-lg font-semibold text-matcha-dark mb-2">
          Review Title *
        </label>
        <input
          id="title"
          type="text"
          value={reviewTitle}
          onChange={(e) => setReviewTitle(e.target.value)}
          placeholder="Sum up your experience in a few words"
          maxLength={100}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha text-lg"
        />
        <p className="mt-1 text-sm text-text-secondary">
          {reviewTitle.length}/100 characters
        </p>
      </div>

      {/* Review Text */}
      <div>
        <label htmlFor="review" className="block text-lg font-semibold text-matcha-dark mb-2">
          Your Review *
        </label>
        <textarea
          id="review"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Share your detailed experience with this matcha..."
          rows={6}
          required
          minLength={20}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha resize-none"
        />
        <p className="mt-1 text-sm text-text-secondary">
          {reviewText.length} characters (minimum 20)
        </p>
      </div>

      {/* Flavor Profile */}
      <div>
        <h3 className="text-lg font-semibold text-matcha-dark mb-4">
          Flavor Profile
        </h3>
        <div className="space-y-4">
          <FlavorRatingSlider
            label="Umami"
            value={umamiRating}
            onChange={setUmamiRating}
            description="Savory, rich depth"
          />
          <FlavorRatingSlider
            label="Sweetness"
            value={sweetnessRating}
            onChange={setSweetnessRating}
            description="Natural sweetness"
          />
          <FlavorRatingSlider
            label="Vegetal"
            value={vegetalRating}
            onChange={setVegetalRating}
            description="Grassy, fresh notes"
          />
          <FlavorRatingSlider
            label="Creaminess"
            value={creaminessRating}
            onChange={setCreaminessRating}
            description="Smooth, creamy texture"
          />
          <FlavorRatingSlider
            label="Astringency"
            value={astringencyRating}
            onChange={setAstringencyRating}
            description="Drying sensation"
          />
          <FlavorRatingSlider
            label="Bitterness"
            value={bitternessRating}
            onChange={setBitternessRating}
            description="Bitter notes"
          />
        </div>
      </div>

      {/* Powder Quality */}
      <div>
        <h3 className="text-lg font-semibold text-matcha-dark mb-4">
          Powder Quality
        </h3>
        <div className="space-y-4">
          <FlavorRatingSlider
            label="Texture / Fineness"
            value={powderTexture}
            onChange={setPowderTexture}
            description="How fine and smooth the powder is"
          />
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="text-lg font-semibold text-matcha-dark mb-4">
          Color (Rate 1-5)
        </h3>
        <div className="space-y-4">
          <FlavorRatingSlider
            label="Dry Powder Color"
            value={dryPowderColor}
            onChange={setDryPowderColor}
            description="How vibrant the powder looks"
          />
          <FlavorRatingSlider
            label="Whisked Color"
            value={whiskedColor}
            onChange={setWhiskedColor}
            description="Color after whisking with water"
          />
          <FlavorRatingSlider
            label="Latte Color"
            value={latteColor}
            onChange={setLatteColor}
            description="Color when mixed with milk"
          />
        </div>
      </div>

      {/* Best For */}
      <div>
        <h3 className="text-lg font-semibold text-matcha-dark mb-3">
          Best For (Optional)
        </h3>
        <p className="text-sm text-text-secondary mb-3">
          What preparation methods work best with this matcha?
        </p>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={bestForTraditional}
              onChange={(e) => setBestForTraditional(e.target.checked)}
              className="rounded border-gray-300 text-matcha focus:ring-matcha"
            />
            <span className="text-sm text-text-primary">Traditional Tea</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={bestForUsucha}
              onChange={(e) => setBestForUsucha(e.target.checked)}
              className="rounded border-gray-300 text-matcha focus:ring-matcha"
            />
            <span className="text-sm text-text-primary">Usucha (Thin Tea)</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={bestForKoicha}
              onChange={(e) => setBestForKoicha(e.target.checked)}
              className="rounded border-gray-300 text-matcha focus:ring-matcha"
            />
            <span className="text-sm text-text-primary">Koicha (Thick Tea)</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={bestForHotWhisked}
              onChange={(e) => setBestForHotWhisked(e.target.checked)}
              className="rounded border-gray-300 text-matcha focus:ring-matcha"
            />
            <span className="text-sm text-text-primary">Hot Whisked</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={bestForColdWhisked}
              onChange={(e) => setBestForColdWhisked(e.target.checked)}
              className="rounded border-gray-300 text-matcha focus:ring-matcha"
            />
            <span className="text-sm text-text-primary">Cold Whisked</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={bestForLattes}
              onChange={(e) => setBestForLattes(e.target.checked)}
              className="rounded border-gray-300 text-matcha focus:ring-matcha"
            />
            <span className="text-sm text-text-primary">Lattes</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={bestForBaking}
              onChange={(e) => setBestForBaking(e.target.checked)}
              className="rounded border-gray-300 text-matcha focus:ring-matcha"
            />
            <span className="text-sm text-text-primary">Baking</span>
          </label>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 border-t border-gray-200 flex gap-4">
        <button
          type="button"
          onClick={handleCancel}
          className="flex-1 btn-secondary text-lg py-4"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex-1 btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Saving Changes...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
