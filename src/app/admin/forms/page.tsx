import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/admin/empty-state';
import { InquiryStatus } from '@/components/admin/inquiry-status';
import { formatDate } from '@/lib/utils';
import type { Inquiry } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function FormsPage() {
  const items = (await listRows('inquiries', { order: 'created_at' })) as Inquiry[];
  return (
    <div>
      <PageHeader title="Forms · Inquiries" description="Contact form submissions from your site." />
      {items.length === 0 ? <EmptyState title="No submissions yet" /> : (
        <div className="space-y-3">
          {items.map((i) => (
            <div key={i.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><p className="font-medium">{i.name} <span className="text-muted">· {i.email}</span></p>{i.phone && <p className="text-sm text-muted">{i.phone}</p>}</div>
                <div className="flex items-center gap-3"><span className="text-xs text-muted">{formatDate(i.created_at)}</span><InquiryStatus id={i.id} status={i.status} /></div>
              </div>
              <p className="mt-3 text-sm text-fg/90">{i.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
