import { PageHeader } from '@/components/admin/page-header';
import { DataTools } from '@/components/admin/data-tools';
import { SUPER_ADMIN_EMAIL } from '@/lib/constants';
export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" description="Platform configuration, data export and backups." />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-semibold">General</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Super admin</dt><dd>{SUPER_ADMIN_EMAIL}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Auth provider</dt><dd>Supabase</dd></div>
            <div className="flex justify-between"><dt className="text-muted">RLS</dt><dd className="text-green-500">Enabled</dd></div>
          </dl>
        </div>
        <DataTools />
      </div>
    </div>
  );
}
