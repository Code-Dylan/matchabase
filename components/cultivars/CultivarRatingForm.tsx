'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface CultivarRatingFormProps {
  cultivarId: string;
  initialRatings: { umami: number; sweetness: number; vegetal: number; astringency: number } | null;
  isLoggedIn: boolean;
}

export default function CultivarRatingForm({ cultivarId, initialRatings, isLoggedIn }: CultivarRatingFormProps) {
  const router = useRouter();
  const [umami, setUmami] = useState(initialRatings?.umami || 3);
  const [sweetness, setSweetness] = useState(initialRatings?.sweetness || 3);
  const [vegetal, setVegetal] = useState(initialRatings?.vegetal || 3);
  const [astringency, setAstringency] = useState(initialRatings?.astringency || 3);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch(`/api/cultivars/${cultivarId}/rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ umami, sweetness, vegetal, astringency }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit rating');
      setMessage('Rating saved!');
      router.refresh();
    } catch (err: any) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const RatingSlider = ({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) => (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-bold text-matcha">{value}/5</span>
      </div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(v => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`w-8 h-8 rounded-full border transition-all ${
              v <= value ? 'bg-matcha text-white border-matcha' : 'bg-gray-100 border-gray-200 hover:bg-gray-200'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-semibold text-matcha-dark">Rate this Cultivar</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RatingSlider label="Umami" value={umami} onChange={setUmami} />
        <RatingSlider label="Sweetness" value={sweetness} onChange={setSweetness} />
        <RatingSlider label="Vegetal" value={vegetal} onChange={setVegetal} />
        <RatingSlider label="Astringency" value={astringency} onChange={setAstringency} />
      </div>
      {message && <p className="text-sm text-center text-matcha">{message}</p>}
      <button type="submit" disabled={loading} className="btn-primary w-full md:w-auto">
        {loading ? 'Saving...' : 'Submit Ratings'}
      </button>
    </form>
  );
}