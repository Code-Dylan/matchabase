'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function deleteMatcha(id: string) {
  const supabase = await createAdminClient();
  const table = supabase.from('matchas') as any;
  const { error } = await table.delete().eq('id', id);

  if (error) {
    console.error('Delete matcha error:', error);
    throw new Error(error.message);
  }

  revalidatePath('/admin/matchas');
  revalidatePath('/matchas');
  redirect('/admin/matchas');
}