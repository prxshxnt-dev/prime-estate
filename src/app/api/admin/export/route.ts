import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
const ALLOWED = ['properties', 'testimonials', 'faqs', 'pricing_plans', 'inquiries', 'blog_posts', 'categories'];
export async function GET(request: Request) {
  await requireAdmin();
  const table = new URL(request.url).searchParams.get('table') ?? '';
  if (!ALLOWED.includes(table)) return NextResponse.json({ error: 'Invalid table' }, { status: 400 });
  const supabase = await createClient();
  const { data, error } = await supabase.from(table).select('*');
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: { 'Content-Type': 'application/json', 'Content-Disposition': `attachment; filename="${table}.json"` },
  });
}
