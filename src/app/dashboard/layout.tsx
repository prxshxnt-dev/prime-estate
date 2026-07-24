import Link from 'next/link';
import { Building2, LayoutDashboard, User, Settings, LogOut, Shield } from 'lucide-react';
import { requireUser } from '@/lib/auth';
import { SUPER_ADMIN_EMAIL } from '@/lib/constants';
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const profile = await requireUser();
  const isAdmin = profile.role === 'admin' || profile.role === 'super_admin' || profile.email === SUPER_ADMIN_EMAIL;
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-display font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-black"><Building2 className="h-4 w-4" /></span>Prime Estate
          </Link>
          <div className="flex items-center gap-3 text-sm">
            {isAdmin && <Link href="/admin" className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 hover:border-accent/50"><Shield className="h-4 w-4 text-accent" /> Admin</Link>}
            <span className="hidden text-muted sm:inline">{profile.email}</span>
            <form action="/auth/signout" method="post"><button className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 hover:border-red-500/50 hover:text-red-500"><LogOut className="h-4 w-4" /> Sign out</button></form>
          </div>
        </div>
      </header>
      <div className="container grid gap-8 py-8 md:grid-cols-[200px_1fr]">
        <nav className="space-y-1 text-sm">
          {[{ href: '/dashboard', label: 'Overview', icon: LayoutDashboard }, { href: '/dashboard/profile', label: 'Profile', icon: User }, { href: '/dashboard/settings', label: 'Settings', icon: Settings }].map((i) => (
            <Link key={i.href} href={i.href} className="flex items-center gap-2 rounded-xl px-3 py-2 text-muted hover:bg-card hover:text-fg"><i.icon className="h-4 w-4" /> {i.label}</Link>
          ))}
        </nav>
        <div>{children}</div>
      </div>
    </div>
  );
}
