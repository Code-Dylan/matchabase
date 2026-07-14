'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, BookmarkPlus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface AddToCollectionButtonProps {
  matchaId: string;
  type: 'collection' | 'wishlist';
}

export function AddToCollectionButton({ matchaId, type }: AddToCollectionButtonProps) {
  const router = useRouter();
  const [isAdded, setIsAdded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUserId(data.user?.id || null);
    });
  }, []);

  useEffect(() => {
    if (userId) {
      supabase
        .from('user_profiles')
        .select(type)
        .eq('id', userId)
        .single()
        .then(({ data }) => {
          const list = (data as any)?.[type] as string[] || [];
          setIsAdded(list.includes(matchaId));
        });
    }
  }, [userId, matchaId]);

  const handleToggle = async () => {
    if (!userId) {
      router.push('/login');
      return;
    }
    setLoading(true);
    try {
      const { data: profile } = await supabase
        .from('user_profiles')
        .select(type)
        .eq('id', userId)
        .single();
      const currentList = ((profile as any)?.[type] as string[]) || [];
      const newList = isAdded
        ? currentList.filter(id => id !== matchaId)
        : [...currentList, matchaId];
      const updateData = type === 'collection' ? { collection: newList } : { wishlist: newList };
      // @ts-expect-error - Supabase type inference issue with dynamic column updates
      await supabase.from('user_profiles').update(updateData).eq('id', userId);
      setIsAdded(!isAdded);
      router.refresh();
    } catch (err) {
      console.error(err);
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
      className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-colors ${
        isAdded ? 'bg-matcha text-white border-matcha' : 'bg-white text-matcha border-matcha hover:bg-matcha-light'
      } disabled:opacity-50`}
    >
      <Icon className="h-5 w-5" />
      <span>{loading ? 'Saving...' : isAdded ? `In ${label}` : `Add to ${label}`}</span>
    </button>
  );
}