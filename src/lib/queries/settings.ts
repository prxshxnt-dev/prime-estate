import { createClient } from '@/lib/supabase/server';
import type { Appearance } from '@/types/database';
import { DEFAULT_APPEARANCE } from '@/lib/defaults';
export async function getAppearance(): Promise<Appearance> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('site_settings').select('value').eq('key', 'appearance').single();
    if (!data?.value) return DEFAULT_APPEARANCE;
    return { ...DEFAULT_APPEARANCE, ...(data.value as Partial<Appearance>) };
  } catch { return DEFAULT_APPEARANCE; }
}
