'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface SubmitCultivarFormProps {
  userId: string;
}

export function SubmitCultivarForm({ userId }: SubmitCultivarFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [cultivarName, setCultivarName] = useState('');
  const [traditionalName, setTraditionalName] = useState('');
  const [description, setDescription] = useState('');
  const [source, setSource] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // For now, just show success
    // In production, you'd save this to a "cultivar_submissions" table
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
    }, 1000);
  };

  if (success) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🌿</div>
        <h2 className="text-2xl font-bold text-matcha-dark mb-2">
          Cultivar Submitted!
        </h2>
        <p className="text-text-secondary mb-6">
          Thank you for your submission! Our team will review it and add it to the database if approved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push('/matchas/add')}
            className="btn-primary"
          >
            Back to Add Matcha
          </button>
          <button
            onClick={() => router.push('/cultivars')}
            className="btn-secondary"
          >
            View All Cultivars
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="cultivarName" className="block text-sm font-medium text-matcha-dark mb-1">
          Cultivar Name (English) *
        </label>
        <input
          type="text"
          id="cultivarName"
          value={cultivarName}
          onChange={(e) => setCultivarName(e.target.value)}
          placeholder="e.g., Yabukita"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
        />
      </div>

      <div>
        <label htmlFor="traditionalName" className="block text-sm font-medium text-matcha-dark mb-1">
          Traditional Name (Optional)
        </label>
        <input
          type="text"
          id="traditionalName"
          value={traditionalName}
          onChange={(e) => setTraditionalName(e.target.value)}
          placeholder="e.g., やぶきた"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
        />
        <p className="text-xs text-text-secondary mt-1">
          Original name in Japanese, Chinese, or other script
        </p>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-matcha-dark mb-1">
          Description *
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief description of the cultivar, its characteristics, origin, etc."
          rows={4}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha resize-none"
        />
      </div>

      <div>
        <label htmlFor="source" className="block text-sm font-medium text-matcha-dark mb-1">
          Source/Reference (Optional)
        </label>
        <input
          type="url"
          id="source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="Link to source or reference"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
        />
        <p className="text-xs text-text-secondary mt-1">
          Website or documentation about this cultivar
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary py-3 disabled:opacity-50"
      >
        {loading ? 'Submitting...' : 'Submit Cultivar'}
      </button>
    </form>
  );
}
