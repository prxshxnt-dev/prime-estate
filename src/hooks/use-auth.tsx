'use client';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/client';
import { SUPER_ADMIN_EMAIL } from '@/lib/constants';

type AuthCtx = { user: User | null; session: Session | null; role: string | null; isAdmin: boolean; loading: boolean; signOut: () => Promise<void>; };
const Ctx = createContext<AuthCtx>({ user: null, session: null, role: null, isAdmin: false, loading: true, signOut: async () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => { if (!active) return; setSession(data.session); setLoading(false); });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => { active = false; sub.subscription.unsubscribe(); };
  }, [supabase]);

  useEffect(() => {
    if (!session?.user) { setRole(null); return; }
    supabase.from('profiles').select('role').eq('id', session.user.id).single()
      .then(({ data }) => setRole((data?.role as string) ?? 'user'));
  }, [session, supabase]);

  const value = useMemo<AuthCtx>(() => {
    const email = session?.user?.email;
    const isAdmin = role === 'admin' || role === 'super_admin' || email === SUPER_ADMIN_EMAIL;
    return { user: session?.user ?? null, session, role, isAdmin, loading, signOut: async () => { await supabase.auth.signOut(); } };
  }, [session, role, loading, supabase]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);
