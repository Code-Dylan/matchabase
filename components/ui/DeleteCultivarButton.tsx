'use client';

import { useTransition } from 'react';
import { deleteCultivar } from '@/app/actions/delete-cultivar';

interface DeleteCultivarButtonProps {
  cultivarId: string;
  cultivarName: string;
  source: 'cultivars' | 'submission' | 'static';
}

export function DeleteCultivarButton({ cultivarId, cultivarName, source }: DeleteCultivarButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (source === 'static') {
      alert('This cultivar is from the static list and cannot be deleted.');
      return;
    }
    if (confirm(`Are you sure you want to delete "${cultivarName}"? This action cannot be undone.`)) {
      startTransition(async () => {
        await deleteCultivar(cultivarId, source);
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending || source === 'static'}
      className={`btn-secondary flex items-center gap-2 ${
        source === 'static' ? 'text-gray-400 border-gray-300 cursor-not-allowed' : 'text-red-600 border-red-300 hover:bg-red-50'
      }`}
    >
      <span>🗑️</span> {isPending ? 'Deleting...' : source === 'static' ? 'Cannot Delete (Static)' : 'Delete'}
    </button>
  );
}