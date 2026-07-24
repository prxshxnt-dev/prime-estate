'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';
import { useAuth } from '@/hooks/use-auth';

const LINKS = [
  { label: 'Properties', href: '/#properties' },
  { label: 'Services', href: '/#features' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Stories', href: '/#testimonials' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar({ siteName = 'Prime Estate' }: { siteName?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, isAdmin } = useAuth();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled ? 'py-2' : 'py-4')}>
      <nav className={cn('container flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300', scrolled ? 'glass shadow-soft' : 'bg-transparent')}>
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-black"><Building2 className="h-4 w-4" /></span>
          {siteName}
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-card hover:text-fg">{l.label}</Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {user ? (
            <Link href={isAdmin ? '/admin' : '/dashboard'}><Button size="sm">{isAdmin ? 'Admin' : 'Dashboard'}</Button></Link>
          ) : (
            <>
              <Link href="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
              <Link href="/signup"><Button variant="accent" size="sm">Get Started</Button></Link>
            </>
          )}
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="container mt-2 md:hidden">
            <div className="glass flex flex-col gap-1 rounded-2xl p-3">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm hover:bg-card">{l.label}</Link>
              ))}
              <div className="mt-2 flex items-center gap-2 px-1">
                <ThemeToggle />
                {user ? (
                  <Link href={isAdmin ? '/admin' : '/dashboard'} className="flex-1"><Button className="w-full" size="sm">{isAdmin ? 'Admin' : 'Dashboard'}</Button></Link>
                ) : (
                  <>
                    <Link href="/login" className="flex-1"><Button variant="outline" size="sm" className="w-full">Sign in</Button></Link>
                    <Link href="/signup" className="flex-1"><Button variant="accent" size="sm" className="w-full">Join</Button></Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
