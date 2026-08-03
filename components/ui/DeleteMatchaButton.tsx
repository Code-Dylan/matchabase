'use client';

import { useTransition } from 'react';
import { deleteMatcha } from '@/app/actions/delete-matcha';

export function DeleteMatchaButton({ matchaId, matchaName }: { matchaId: string; matchaName: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete "${matchaName}"? This action cannot be undone.`)) {
      startTransition(async () => {
        await deleteMatcha(matchaId);
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="btn-secondary flex items-center gap-2 text-red-600 border-red-300 hover:bg-red-50"
    >
      <span>🗑️</span> {isPending ? 'Deleting...' : 'Delete'}
    </button>
  );
}