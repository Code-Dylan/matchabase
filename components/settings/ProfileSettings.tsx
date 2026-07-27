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

      // 🔍 Log the userId and updateData to the console
      console.log('Profile update - userId:', userId);
      console.log('Profile update - updateData:', updateData);

      const table = supabase.from('user_profiles') as any;
      const { data, error: updateError } = await table
        .update(updateData)
        .eq('id', userId)
        .select(); // Add .select() to return the updated row

      if (updateError) {
        console.error('Profile update error (full):', updateError);
        setError(updateError.message || 'Failed to update profile');
        setLoading(false);
        return;
      }

      console.log('Profile update - response data:', data);

      setSuccess(true);
      router.refresh();

      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      console.error('Profile update error (catch):', err);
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
        <label htmlFor="displayName" className="block text-sm font-medium text-matcha-dark mb-2">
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
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
        />
        <p className="mt-1 text-xs text-text-secondary">
          This is how your name will appear on reviews and comments
        </p>
      </div>

      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-matcha-dark mb-2">
          Bio (Optional)
        </label>
        <textarea
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell us about yourself..."
          rows={4}
          maxLength={500}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha resize-none"
        />
        <p className="mt-1 text-xs text-text-secondary">{bio.length}/500 characters</p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Saving...' : 'Save Changes'}
      </button>
    </form>
  );
}