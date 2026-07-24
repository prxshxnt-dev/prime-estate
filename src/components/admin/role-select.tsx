'use client';
import { useTransition } from 'react';
import { toast } from 'sonner';
import { updateUserRole } from '@/app/admin/actions';
const ROLES = ['user', 'editor', 'admin', 'super_admin'];
export function RoleSelect({ id, role, disabled }: { id: string; role: string; disabled?: boolean }) {
  const [pending, start] = useTransition();
  return (
    <select defaultValue={role} disabled={disabled || pending} onChange={(e) => start(async () => { const res = await updateUserRole(id, e.target.value); if (res?.error) toast.error(res.error); else toast.success('Role updated'); })}
      className="rounded-lg border border-border bg-card/60 px-2 py-1 text-xs capitalize disabled:opacity-50">{ROLES.map((r) => <option key={r} value={r}>{r.replace('_', ' ')}</option>)}</select>
  );
}
