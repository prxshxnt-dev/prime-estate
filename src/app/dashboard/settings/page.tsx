import { requireUser } from '@/lib/auth';
import { Card, CardContent } from '@/components/ui/card';
export default async function UserSettingsPage() {
  await requireUser();
  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Settings</h1>
      <p className="mt-2 text-muted">Manage notifications and security preferences.</p>
      <Card className="mt-8 max-w-lg"><CardContent className="space-y-4 pt-6 text-sm">
        <label className="flex items-center justify-between"><span>Email me new matching listings</span><input type="checkbox" defaultChecked className="h-4 w-8 accent-[rgb(var(--accent))]" /></label>
        <label className="flex items-center justify-between"><span>Weekly market digest</span><input type="checkbox" defaultChecked className="h-4 w-8 accent-[rgb(var(--accent))]" /></label>
        <label className="flex items-center justify-between"><span>Product updates</span><input type="checkbox" className="h-4 w-8 accent-[rgb(var(--accent))]" /></label>
      </CardContent></Card>
    </div>
  );
}
