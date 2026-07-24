import type { MetadataRoute } from 'next';
import { createClient } from '@/lib/supabase/server';
import { SITE } from '@/lib/constants';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/properties`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/login`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/signup`, changeFrequency: 'yearly', priority: 0.3 },
  ];
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('properties').select('slug, updated_at').eq('published', true);
    const dynamic: MetadataRoute.Sitemap = (data ?? []).map((p: { slug: string; updated_at: string }) => ({
      url: `${base}/properties/${p.slug}`, lastModified: p.updated_at, changeFrequency: 'weekly', priority: 0.8,
    }));
    return [...staticRoutes, ...dynamic];
  } catch { return staticRoutes; }
}
