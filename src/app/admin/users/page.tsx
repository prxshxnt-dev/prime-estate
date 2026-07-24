import Image from 'next/image';
import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { RoleSelect } from '@/components/admin/role-select';
import { SUPER_ADMIN_EMAIL } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import type { Profile } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function UsersPage() {
  const users = (await listRows('profiles', { order: 'created_at' })) as Profile[];
  return (
    <div>
      <PageHeader title="Users" description="Manage members and role-based access." />
      <div className="overflow-hidden rounded-2xl border border-border"><div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-card/60 text-left text-muted"><tr><th className="px-4 py-3 font-medium">User</th><th className="px-4 py-3 font-medium">Joined</th><th className="px-4 py-3 font-medium">Role</th></tr></thead>
          <tbody>
            {users.map((u) => {
              const locked = u.email === SUPER_ADMIN_EMAIL;
              return (
                <tr key={u.id} className="border-t border-border">
                  <td className="px-4 py-3"><div className="flex items-center gap-3">
                    {u.avatar_url ? <Image src={u.avatar_url} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" /> : <span className="grid h-8 w-8 place-items-center rounded-full bg-accent/10 text-xs font-medium text-accent">{(u.full_name ?? u.email).charAt(0).toUpperCase()}</span>}
                    <div><p className="font-medium">{u.full_name ?? '—'}</p><p className="text-xs text-muted">{u.email}</p></div>
                  </div></td>
                  <td className="px-4 py-3 text-muted">{formatDate(u.created_at)}</td>
                  <td className="px-4 py-3">{locked ? <span className="rounded-full bg-accent/10 px-2 py-1 text-xs text-accent">Super Admin</span> : <RoleSelect id={u.id} role={u.role} />}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div></div>
    </div>
  );
}
