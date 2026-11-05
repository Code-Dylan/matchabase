'use client';

import { useTransition } from 'react';
import { deleteBrand } from '@/app/actions/brand';

interface DeleteBrandButtonProps {
  brandId: string;
  brandName: string;
  compact?: boolean;
}

export function DeleteBrandButton({ brandId, brandName, compact }: DeleteBrandButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!confirm(`Delete brand "${brandName}"? This cannot be undone. If the brand has matchas linked, you must delete or reassign them first.`)) return;
    startTransition(async () => {
      try {
        await deleteBrand(brandId);
      } catch (err: any) {
        alert(err.message || 'Failed to delete brand');
      }
    });
  };

  if (compact) {
    return (
      <button
        onClick={handleDelete}
        disabled={isPending}
        className="text-xs px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
      >
        {isPending ? 'Deleting...' : 'Delete'}
      </button>
    );
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors disabled:opacity-50"
    >
      {isPending ? 'Deleting...' : 'Delete'}
    </button>
  );
}
