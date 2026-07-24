'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, BarChart3, Activity, Building2, FileText, Files, Tags, Quote,
  HelpCircle, Image as ImageIcon, Inbox, Bell, Users, Palette, Search, ScrollText, Settings, Menu, X, Shield,
} from 'lucide-react';
import { ADMIN_NAV } from '@/lib/constants';
import { cn } from '@/lib/utils';
const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, BarChart3, Activity, Building2, FileText, Files, Tags, Quote,
  HelpCircle, Image: ImageIcon, Inbox, Bell, Users, Palette, Search, ScrollText, Settings,
};
export function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const nav = (
    <nav className="flex flex-col gap-6 p-4">
      {ADMIN_NAV.map((group) => (
        <div key={group.group}>
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">{group.group}</p>
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const Icon = ICONS[item.icon] ?? LayoutDashboard;
              const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
              return (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                  className={cn('flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors', active ? 'bg-accent/10 font-medium text-accent' : 'text-muted hover:bg-card hover:text-fg')}>
                  <Icon className="h-4 w-4" /> {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
  return (
    <>
      <button onClick={() => setOpen(true)} className="fixed left-4 top-4 z-50 grid h-10 w-10 place-items-center rounded-full border border-border bg-card lg:hidden"><Menu className="h-5 w-5" /></button>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 overflow-y-auto border-r border-border bg-card/40 lg:block">
        <Link href="/admin" className="flex items-center gap-2 px-6 py-5 font-display text-lg font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-black"><Shield className="h-4 w-4" /></span>Admin
        </Link>
        {nav}
      </aside>
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-50 bg-black/50 lg:hidden" />
            <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto border-r border-border bg-card lg:hidden">
              <div className="flex items-center justify-between px-6 py-5"><span className="font-display text-lg font-semibold">Admin</span><button onClick={() => setOpen(false)}><X className="h-5 w-5" /></button></div>
              {nav}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
