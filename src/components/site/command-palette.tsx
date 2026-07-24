'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, Building2, LogIn, LayoutDashboard, Mail, ArrowRight } from 'lucide-react';
const COMMANDS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Browse properties', href: '/properties', icon: Building2 },
  { label: 'Contact us', href: '/#contact', icon: Mail },
  { label: 'Sign in', href: '/login', icon: LogIn },
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
];
export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const filtered = COMMANDS.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] grid place-items-start bg-black/50 pt-[15vh] backdrop-blur-sm">
          <motion.div initial={{ scale: 0.96, y: -10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: -10 }} onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-4 w-4 text-muted" />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages and actions…" className="h-12 w-full bg-transparent text-sm outline-none" />
              <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted">ESC</kbd>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 && <p className="px-3 py-6 text-center text-sm text-muted">No results</p>}
              {filtered.map((c) => (
                <button key={c.href} onClick={() => { setOpen(false); router.push(c.href); }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-bg">
                  <c.icon className="h-4 w-4 text-accent" /> {c.label}
                  <ArrowRight className="ml-auto h-3.5 w-3.5 text-muted" />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
