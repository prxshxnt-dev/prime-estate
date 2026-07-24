import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { SUPER_ADMIN_EMAIL } from '@/lib/constants';
import type { Profile } from '@/types/database';

export async function getCurrentProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
  return (data as Profile) ?? null;
}
export async function requireUser(): Promise<Profile> {
  const profile = await getCurrentProfile();
  if (!profile) redirect('/login');
  return profile;
}
export async function requireAdmin(): Promise<Profile> {
  const profile = await getCurrentProfile();
  const isAdmin = profile && (profile.role === 'admin' || profile.role === 'super_admin' || profile.email === SUPER_ADMIN_EMAIL);
  if (!isAdmin) redirect('/dashboard');
  return profile!;
}
export async function logAudit(action: string, entity: string, entityId?: string, metadata: Record<string, unknown> = {}) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from('audit_logs').insert({
      actor_id: user?.id ?? null, actor_email: user?.email ?? null,
      action, entity, entity_id: entityId ?? null, metadata,
    });
  } catch { /* non-fatal */ }
}
