import { requireUser } from '@/lib/auth';
import { ProfileForm } from '@/components/dashboard/profile-form';
export default async function ProfilePage() {
  const profile = await requireUser();
  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Your profile</h1>
      <p className="mt-2 text-muted">Update how you appear across Prime Estate.</p>
      <div className="mt-8 max-w-lg"><ProfileForm defaults={{ full_name: profile.full_name ?? '', avatar_url: profile.avatar_url ?? '' }} /></div>
    </div>
  );
}
