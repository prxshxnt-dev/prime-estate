import { createClient } from '@/lib/supabase/server';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/admin/empty-state';
import { formatDate } from '@/lib/utils';
import type { NotificationRow } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function NotificationsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(50);
  const items = (data as NotificationRow[]) ?? [];
  return (
    <div>
      <PageHeader title="Notifications" description="System and engagement notifications." />
      {items.length === 0 ? <EmptyState title="You're all caught up" hint="New notifications will appear here." /> : (
        <div className="space-y-2">
          {items.map((n) => (
            <div key={n.id} className={`rounded-2xl border border-border p-4 ${n.read ? 'bg-card/40' : 'bg-card'}`}>
              <div className="flex items-start justify-between"><div><p className="font-medium">{n.title}</p>{n.body && <p className="text-sm text-muted">{n.body}</p>}</div><span className="text-xs text-muted">{formatDate(n.created_at)}</span></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
