'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function updateBrand(id: string, data: any) {
  const supabase = await createAdminClient();
  const table = supabase.from('brands') as any;

  delete data.id;
  delete data.created_at;
  delete data.updated_at;

  const { error } = await table.update(data).eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/admin/brands');
  revalidatePath('/brands');
  if (data.slug) revalidatePath(`/brands/${data.slug}`);
  redirect('/admin/brands');
}

export async function deleteBrand(id: string) {
  const supabase = await createAdminClient();

  // Check if any matchas use this brand
  const { data: linkedMatchas } = await (supabase
    .from('matchas')
    .select('id, brand_name, product_name')
    .eq('brand_id', id) as any);

  if (linkedMatchas && linkedMatchas.length > 0) {
    throw new Error(
      `Cannot delete brand: ${linkedMatchas.length} matcha(s) are linked to it. Delete or reassign those matchas first.`
    );
  }

  const table = supabase.from('brands') as any;
  const { error } = await table.delete().eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/admin/brands');
  revalidatePath('/brands');
  redirect('/admin/brands');
}

export async function approveBrand(id: string) {
  const supabase = await createAdminClient();
  const table = supabase.from('brands') as any;
  const { error } = await table.update({ status: 'approved' }).eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/admin/brands');
  revalidatePath('/brands');
}

export async function rejectBrand(id: string) {
  const supabase = await createAdminClient();
  const table = supabase.from('brands') as any;
  const { error } = await table.update({ status: 'rejected' }).eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/admin/brands');
  revalidatePath('/brands');
}
