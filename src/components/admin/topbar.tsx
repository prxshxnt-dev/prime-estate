import Link from 'next/link';
import { Home, LogOut } from 'lucide-react';
import { ThemeToggle } from '@/components/site/theme-toggle';
export function AdminTopbar({ email }: { email: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/80 backdrop-blur">
      <div className="flex h-16 items-center justify-end gap-3 px-6 pl-16 lg:pl-6">
        <Link href="/" className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm hover:border-accent/50"><Home className="h-4 w-4" /> <span className="hidden sm:inline">View site</span></Link>
        <ThemeToggle />
        <span className="hidden text-sm text-muted md:inline">{email}</span>
        <form action="/auth/signout" method="post"><button className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm hover:border-red-500/50 hover:text-red-500"><LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Sign out</span></button></form>
      </div>
    </header>
  );
}
