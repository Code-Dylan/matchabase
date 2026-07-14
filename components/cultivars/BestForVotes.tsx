'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ThumbsUp } from 'lucide-react';

interface BestForVotesProps {
  cultivarId: string;
  tags: string[];
  voteCounts: Record<string, number>;
  userVotedTags: string[];
  isLoggedIn: boolean;
}

export default function BestForVotes({ cultivarId, tags, voteCounts, userVotedTags, isLoggedIn }: BestForVotesProps) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [localUserVotes, setLocalUserVotes] = useState<string[]>(userVotedTags);
  const [localCounts, setLocalCounts] = useState(voteCounts);

  const handleVote = async (tag: string) => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    setLoading(tag);
    try {
      const res = await fetch(`/api/cultivars/${cultivarId}/bestfor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tag }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error('Failed to vote');
      if (data.voteRemoved) {
        setLocalUserVotes(prev => prev.filter(t => t !== tag));
        setLocalCounts(prev => ({ ...prev, [tag]: Math.max(0, (prev[tag] || 0) - 1) }));
      } else {
        setLocalUserVotes(prev => [...prev, tag]);
        setLocalCounts(prev => ({ ...prev, [tag]: (prev[tag] || 0) + 1 }));
      }
      router.refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(null);
    }
  };

  const sortedTags = [...tags].sort((a, b) => (localCounts[b] || 0) - (localCounts[a] || 0));

  return (
    <div className="flex flex-wrap gap-3">
      {sortedTags.map(tag => {
        const count = localCounts[tag] || 0;
        const voted = localUserVotes.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => handleVote(tag)}
            disabled={loading === tag}
            className={`px-4 py-2 rounded-full border-2 transition-all flex items-center gap-2 ${
              voted
                ? 'bg-matcha text-white border-matcha'
                : 'bg-white text-gray-700 border-gray-200 hover:border-matcha'
            }`}
          >
            <ThumbsUp className={`h-4 w-4 ${voted ? 'text-white' : 'text-gray-400'}`} />
            <span>{tag}</span>
            <span className="text-xs font-bold bg-white/20 rounded-full px-2 py-0.5">{count}</span>
          </button>
        );
      })}
    </div>
  );
}