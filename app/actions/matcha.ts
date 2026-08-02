'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function updateMatcha(id: string, data: any) {
  const supabase = await createAdminClient();
  const table = supabase.from('matchas') as any;

  // Remove fields that shouldn't be updated directly
  delete data.id;
  delete data.created_at;
  delete data.updated_at; // let the DB handle this
  // Don't delete slug – we keep it, but it's computed from brand+product; we'll update it too

  // If brand or product changed, regenerate slug
  if (data.brand_name && data.product_name) {
    const slug = `${data.brand_name}-${data.product_name}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    data.slug = slug;
  }

  const { error } = await table.update(data).eq('id', id);

  if (error) {
    console.error('Update error:', error);
    throw new Error(error.message);
  }

  // Revalidate both the public matcha page and the admin list
  revalidatePath(`/matchas/${data.slug || ''}`);
  revalidatePath('/admin/matchas');
}