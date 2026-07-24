import { createClient } from '@/lib/supabase/server';
import { PageHeader } from '@/components/admin/page-header';
import { SeoForm } from '@/components/admin/seo-form';
export const dynamic = 'force-dynamic';
export default async function SeoPage() {
  const supabase = await createClient();
  const { data } = await supabase.from('site_settings').select('value').eq('key', 'seo').single();
  const seo = (data?.value as Record<string, string>) ?? {};
  return (
    <div>
      <PageHeader title="SEO" description="Global metadata, Open Graph, robots and sitemap settings." />
      <SeoForm initial={seo} />
      <div className="mt-6 rounded-2xl border border-border bg-card p-6 text-sm text-muted">
        <p className="font-medium text-fg">Auto-generated</p>
        <ul className="mt-3 list-inside list-disc space-y-1">
          <li>Sitemap: <code className="rounded bg-bg px-1">/sitemap.xml</code></li>
          <li>Robots: <code className="rounded bg-bg px-1">/robots.txt</code></li>
          <li>Open Graph & Twitter cards via Next.js Metadata API</li>
          <li>Structured data (JSON-LD) injected on home & property pages</li>
        </ul>
      </div>
    </div>
  );
}
