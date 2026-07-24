import { createClient } from '@/lib/supabase/server';

async function count(table: string, filter?: (q: any) => any) {
  const supabase = await createClient();
  let q = supabase.from(table).select('*', { count: 'exact', head: true });
  if (filter) q = filter(q);
  const { count } = await q;
  return count ?? 0;
}
export async function getAdminMetrics() {
  const [properties, featured, inquiries, newInquiries, users, subscribers] = await Promise.all([
    count('properties'),
    count('properties', (q) => q.eq('featured', true)),
    count('inquiries'),
    count('inquiries', (q) => q.eq('status', 'new')),
    count('profiles'),
    count('newsletter_subscribers'),
  ]);
  return { properties, featured, inquiries, newInquiries, users, subscribers };
}
export async function listRows(table: string, opts: { order?: string; asc?: boolean; limit?: number } = {}) {
  const supabase = await createClient();
  let q = supabase.from(table).select('*');
  if (opts.order) q = q.order(opts.order, { ascending: opts.asc ?? false });
  if (opts.limit) q = q.limit(opts.limit);
  const { data } = await q;
  return data ?? [];
}
