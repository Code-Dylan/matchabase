'use client';

import { useTransition } from 'react';
import { deleteCultivar } from '@/app/actions/delete-cultivar';

export function DeleteCultivarSubmissionButton({ submissionId, cultivarName }: { submissionId: string; cultivarName: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete the submission "${cultivarName}"? This action cannot be undone.`)) {
      startTransition(async () => {
        await deleteCultivar(submissionId, 'submission');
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