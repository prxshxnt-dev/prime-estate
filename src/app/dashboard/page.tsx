import { requireUser } from '@/lib/auth';
import { Card, CardContent } from '@/components/ui/card';
import { Reveal } from '@/components/motion/reveal';
export default async function DashboardPage() {
  const profile = await requireUser();
  return (
    <div>
      <Reveal>
        <h1 className="font-display text-3xl font-semibold">Welcome back, {profile.full_name ?? 'there'}</h1>
        <p className="mt-2 text-muted">Manage your saved searches, viewings, and account from here.</p>
      </Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[{ label: 'Saved properties', value: 0 }, { label: 'Scheduled viewings', value: 0 }, { label: 'Inquiries sent', value: 0 }].map((s) => (
          <Card key={s.label}><CardContent className="pt-6"><p className="font-display text-3xl font-semibold">{s.value}</p><p className="mt-1 text-sm text-muted">{s.label}</p></CardContent></Card>
        ))}
      </div>
      <Card className="mt-6"><CardContent className="pt-6">
        <h2 className="font-semibold">Account</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-muted">Email</dt><dd>{profile.email}</dd></div>
          <div><dt className="text-muted">Role</dt><dd className="capitalize">{profile.role.replace('_', ' ')}</dd></div>
        </dl>
      </CardContent></Card>
    </div>
  );
}
