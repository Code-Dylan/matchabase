'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function deleteCultivar(id: string, source: 'cultivars' | 'submission' | 'static') {
  const supabase = await createAdminClient();

  // If static, we can't delete it from the static list – just redirect
  if (source === 'static') {
    redirect('/admin/cultivars');
  }

  // ✅ Optional: Check if any matchas use this cultivar
  const matchasUsing = await (supabase
    .from('matchas')
    .select('id')
    .contains('cultivars', [id]) as any);

  if (matchasUsing.data && matchasUsing.data.length > 0) {
    throw new Error(
      `Cannot delete cultivar because it's used by ${matchasUsing.data.length} matchas. `
      + 'Remove it from those matchas first.'
    );
  }

  const tableName = source === 'cultivars' ? 'cultivars' : 'cultivar_submissions';
  const table = supabase.from(tableName) as any;
  const { error } = await table.delete().eq('id', id);

  if (error) {
    console.error('Delete cultivar error:', error);
    throw new Error(error.message);
  }

  revalidatePath('/admin/cultivars');
  revalidatePath('/cultivars');
  redirect('/admin/cultivars');
}