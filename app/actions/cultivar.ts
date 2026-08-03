'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function updateCultivar(id: string, data: any, source: 'cultivars' | 'submission' | 'static') {
  try {
    const supabase = await createAdminClient();

    // Remove fields that shouldn't be updated
    delete data.id;
    delete data.created_at;
    delete data.updated_at;
    delete data._source;
    delete data._status;

    if (source === 'submission') {
      // Map form fields to submission table column names (no color/aroma)
      const mappedData = {
        cultivar_name: data.name,
        japanese_name: data.name_japanese || null,
        tier: data.tier,
        rarity: data.rarity,
        description: data.description,
        characteristics: data.characteristics || [],
        history: data.history || '',
        best_for_tags: data.best_for || [],
        status: 'pending', // keep pending
      };
      console.log('Updating submission:', id, mappedData);
      const table = supabase.from('cultivar_submissions') as any;
      const { error } = await table.update(mappedData).eq('id', id);

      if (error) {
        console.error('Update submission error:', error);
        throw new Error(error.message);
      }

      revalidatePath('/admin/cultivars');
    } else if (source === 'static') {
      // Insert into cultivars table (color/aroma are allowed here)
      const insertData = {
        id: id,
        name: data.name,
        name_japanese: data.name_japanese || null,
        tier: data.tier,
        rarity: data.rarity,
        description: data.description,
        characteristics: data.characteristics || [],
        history: data.history || '',
        best_for: data.best_for || [],
        color: data.color || null,
        aroma: data.aroma || null,
      };
      console.log('Inserting static cultivar:', insertData);
      const table = supabase.from('cultivars') as any;
      const { error } = await table.insert(insertData);

      if (error) {
        console.error('Insert static cultivar error:', error);
        throw new Error(error.message);
      }

      revalidatePath(`/cultivars/${id}`);
      revalidatePath('/admin/cultivars');
      redirect('/admin/cultivars');
    } else {
      // Update approved cultivar in cultivars table (color/aroma are allowed)
      const table = supabase.from('cultivars') as any;
      const { error } = await table.update(data).eq('id', id);

      if (error) {
        console.error('Update cultivar error:', error);
        throw new Error(error.message);
      }

      revalidatePath(`/cultivars/${id}`);
      revalidatePath('/admin/cultivars');
      redirect('/admin/cultivars');
    }
  } catch (err) {
    console.error('Cultivar update error:', err);
    throw err;
  }
}