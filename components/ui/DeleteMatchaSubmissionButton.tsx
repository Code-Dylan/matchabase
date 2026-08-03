'use client';

import { useTransition } from 'react';
import { deleteMatcha } from '@/app/actions/delete-matcha';

export function DeleteMatchaSubmissionButton({ matchaId, matchaName }: { matchaId: string; matchaName: string }) {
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
      className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 disabled:opacity-50"
    >
      {isPending ? 'Deleting...' : 'Delete'}
    </button>
  );
}