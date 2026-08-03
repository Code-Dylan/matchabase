'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function deleteMatcha(input: string | FormData) {
  let id: string;

  if (typeof input === 'string') {
    id = input;
  } else {
    const formData = input as FormData;
    const idFromForm = formData.get('id');
    if (!idFromForm) throw new Error('Matcha ID is required');
    id = idFromForm as string;
  }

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