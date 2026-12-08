'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { deleteBrand } from '@/app/actions/brand';

export function DeleteBrandButton({ brandId, brandName }: { brandId: string, brandName: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete "${brandName}"? This action cannot be undone.`)) return;

    setLoading(true);
    try {
      await deleteBrand(brandId);
      router.refresh();
    } catch (err: any) {
      alert(err.message || 'Failed to delete brand. Ensure no matchas are linked to it first.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-sm transition-colors disabled:opacity-50"
      title="Delete Brand"
    >
      <Trash2 className="h-5 w-5" />
    </button>
  );
}
