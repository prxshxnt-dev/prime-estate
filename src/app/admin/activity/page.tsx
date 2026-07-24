import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/admin/empty-state';
import { formatDate } from '@/lib/utils';
import type { AuditLog } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function ActivityPage() {
  const logs = (await listRows('audit_logs', { order: 'created_at', limit: 50 })) as AuditLog[];
  return (
    <div>
      <PageHeader title="Recent Activity" description="Everything happening across your platform." />
      {logs.length === 0 ? <EmptyState title="No activity yet" hint="Actions you take in the admin will appear here." /> : (
        <ol className="relative space-y-4 border-l border-border pl-6">
          {logs.map((l) => (
            <li key={l.id} className="relative">
              <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-accent" />
              <p className="text-sm"><span className="font-medium capitalize">{l.action}</span> on <span className="text-accent">{l.entity}</span> {l.actor_email && <span className="text-muted">by {l.actor_email}</span>}</p>
              <p className="text-xs text-muted">{formatDate(l.created_at)}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
