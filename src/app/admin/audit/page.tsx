import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/admin/empty-state';
import { formatDate } from '@/lib/utils';
import type { AuditLog } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function AuditPage() {
  const logs = (await listRows('audit_logs', { order: 'created_at', limit: 200 })) as AuditLog[];
  return (
    <div>
      <PageHeader title="Audit Logs" description="A complete record of administrative actions." />
      {logs.length === 0 ? <EmptyState title="No audit entries yet" /> : (
        <div className="overflow-hidden rounded-2xl border border-border"><div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-card/60 text-left text-muted"><tr><th className="px-4 py-3 font-medium">Action</th><th className="px-4 py-3 font-medium">Entity</th><th className="px-4 py-3 font-medium">Actor</th><th className="px-4 py-3 font-medium">When</th></tr></thead>
            <tbody>
              {logs.map((l) => (
                <tr key={l.id} className="border-t border-border">
                  <td className="px-4 py-3 font-medium capitalize">{l.action}</td>
                  <td className="px-4 py-3 text-muted">{l.entity} {l.entity_id && <span className="text-xs">#{l.entity_id.slice(0, 8)}</span>}</td>
                  <td className="px-4 py-3 text-muted">{l.actor_email ?? '—'}</td>
                  <td className="px-4 py-3 text-muted">{formatDate(l.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div></div>
      )}
    </div>
  );
}
