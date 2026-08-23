'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

interface ProfileSettingsProps {
  profile: any;
  userId: string;
}

export function ProfileSettings({ profile, userId }: ProfileSettingsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [displayName, setDisplayName] = useState(profile?.display_name || '');
  const [bio, setBio] = useState(profile?.bio || '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    if (!displayName.trim()) {
      setError('Display name is required');
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();

      const updateData = {
        display_name: displayName.trim(),
        bio: bio.trim() || null,
        updated_at: new Date().toISOString(),
      };

      const table = supabase.from('user_profiles') as any;
      const { error: updateError } = await table
        .update(updateData)
        .eq('id', userId);

      if (updateError) {
        console.error('Profile update error:', updateError);
        setError(updateError.message || 'Failed to update profile');
        setLoading(false);
        return;
      }

      window.location.reload();
    } catch (err: any) {
      console.error('Profile update error:', err);
      setError(err.message || 'Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
          Profile updated successfully!
        </div>
      )}

      <div>
        <label htmlFor="displayName" className="block text-sm font-medium text-gray-800 mb-2">
          Display Name *
        </label>
        <input
          type="text"
          id="displayName"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Your name"
          required
          maxLength={50}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha text-gray-800 bg-white"
        />
        <p className="mt-1 text-xs text-gray-600">
          This is how your name will appear on reviews and comments
        </p>
      </div>

      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-gray-800 mb-2">
          Bio (Optional)
        </label>
        <textarea
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell us about yourself..."
          rows={4}
          maxLength={500}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha text-gray-800 bg-white resize-none"
        />
        <p className="mt-1 text-xs text-gray-600">{bio.length}/500 characters</p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-white disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: 'var(--matcha-dark)', border: 'none' }}
      >
        {loading ? 'Saving...' : 'Save Changes'}
      </button>
    </form>
  );
}