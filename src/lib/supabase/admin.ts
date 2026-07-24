import { createClient } from '@supabase/supabase-js';
/**
 * SERVICE-ROLE client. SERVER ONLY. Bypasses RLS. Never import into a client component.
 */
export function createAdminClient() {
  if (typeof window !== 'undefined') throw new Error('createAdminClient must never be used in the browser.');
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}
