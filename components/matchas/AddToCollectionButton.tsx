'use client';

import { useState, useEffect } from 'react';
import { Heart, BookmarkPlus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/lib/hooks/useAuth';

interface AddToCollectionButtonProps {
  matchaId: string;
  type: 'collection' | 'wishlist';
}

export function AddToCollectionButton({ matchaId, type }: AddToCollectionButtonProps) {
  const { user } = useAuth();
  const [isAdded, setIsAdded] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    if (user) {
      checkIfAdded();
    }
  }, [user, matchaId]);

  const checkIfAdded = async () => {
    if (!user) return;

    const { data: profile } = await supabase
      .from('user_profiles')
      .select(type)
      .eq('id', user.id)
      .single();

    if (profile) {
      const list = (profile[type] as string[]) || [];
      setIsAdded(list.includes(matchaId));
    }
  };

  const handleToggle = async () => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    setLoading(true);

    try {
      // Get current list
      const { data: profile } = await supabase
        .from('user_profiles')
        .select(type)
        .eq('id', user.id)
        .single();

      if (!profile) return;

      const currentList = (profile[type] as string[]) || [];
      let newList;

      if (isAdded) {
        // Remove from list
        newList = currentList.filter((id) => id !== matchaId);
      } else {
        // Add to list
        newList = [...currentList, matchaId];
      }

      // Update in database
      await supabase
        .from('user_profiles')
        .update({ [type]: newList })
        .eq('id', user.id);

      setIsAdded(!isAdded);
    } catch (error) {
      console.error(`Error updating ${type}:`, error);
    } finally {
      setLoading(false);
    }
  };

  const Icon = type === 'collection' ? BookmarkPlus : Heart;
  const label = type === 'collection' ? 'Collection' : 'Wishlist';

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-colors ${
        isAdded
          ? 'bg-matcha text-white border-matcha'
          : 'bg-white text-matcha border-matcha hover:bg-matcha-light'
      } disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      <Icon className="h-5 w-5" />
      <span className="font-medium">
        {loading ? 'Saving...' : isAdded ? `In ${label}` : `Add to ${label}`}
      </span>
    </button>
  );
}
