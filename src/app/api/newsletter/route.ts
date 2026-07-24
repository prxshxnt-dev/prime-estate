import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { newsletterSchema } from '@/lib/validations';
import { rateLimit } from '@/lib/rate-limit';
export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') ?? 'anon';
  if (!rateLimit(`news:${ip}`, 5, 60_000)) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  const body = await req.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  const supabase = await createClient();
  const { error } = await supabase.from('newsletter_subscribers').upsert({ email: parsed.data.email }, { onConflict: 'email' });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
