import Link from 'next/link';
import { Building2, Inbox, Users, Mail, ArrowUpRight } from 'lucide-react';
import { getAdminMetrics, listRows } from '@/lib/queries/admin';
import { StatCard } from '@/components/admin/stat-card';
import { PageHeader } from '@/components/admin/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';
import type { Inquiry, AuditLog } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function AdminDashboard() {
  const [metrics, inquiries, logs] = await Promise.all([
    getAdminMetrics(),
    listRows('inquiries', { order: 'created_at', limit: 5 }) as Promise<Inquiry[]>,
    listRows('audit_logs', { order: 'created_at', limit: 6 }) as Promise<AuditLog[]>,
  ]);
  return (
    <div>
      <PageHeader title="Dashboard" description="A live snapshot of your platform." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Properties" value={metrics.properties} icon={<Building2 className="h-5 w-5" />} hint={`${metrics.featured} featured`} />
        <StatCard label="Inquiries" value={metrics.inquiries} icon={<Inbox className="h-5 w-5" />} hint={`${metrics.newInquiries} new`} />
        <StatCard label="Users" value={metrics.users} icon={<Users className="h-5 w-5" />} />
        <StatCard label="Subscribers" value={metrics.subscribers} icon={<Mail className="h-5 w-5" />} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card><CardContent className="pt-6">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Recent inquiries</h2><Link href="/admin/forms" className="flex items-center gap-1 text-sm text-accent hover:underline">View all <ArrowUpRight className="h-3.5 w-3.5" /></Link></div>
          <div className="space-y-3">
            {inquiries.length === 0 && <p className="text-sm text-muted">No inquiries yet.</p>}
            {inquiries.map((i) => (
              <div key={i.id} className="flex items-start justify-between gap-3 border-b border-border pb-3 last:border-0">
                <div className="min-w-0"><p className="truncate text-sm font-medium">{i.name}</p><p className="truncate text-xs text-muted">{i.email}</p></div>
                <span className="shrink-0 rounded-full bg-accent/10 px-2 py-0.5 text-xs capitalize text-accent">{i.status}</span>
              </div>
            ))}
          </div>
        </CardContent></Card>
        <Card><CardContent className="pt-6">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Recent activity</h2><Link href="/admin/audit" className="flex items-center gap-1 text-sm text-accent hover:underline">Audit log <ArrowUpRight className="h-3.5 w-3.5" /></Link></div>
          <div className="space-y-3">
            {logs.length === 0 && <p className="text-sm text-muted">No activity yet.</p>}
            {logs.map((l) => (
              <div key={l.id} className="flex items-center justify-between gap-3 text-sm"><span><span className="font-medium capitalize">{l.action}</span> <span className="text-muted">{l.entity}</span></span><span className="text-xs text-muted">{formatDate(l.created_at)}</span></div>
            ))}
          </div>
        </CardContent></Card>
      </div>
    </div>
  );
}
