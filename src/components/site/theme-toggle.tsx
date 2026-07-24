'use client';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-10 w-10" />;
  const dark = resolvedTheme === 'dark';
  return (
    <button aria-label="Toggle theme" onClick={() => setTheme(dark ? 'light' : 'dark')}
      className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card/60 transition-colors hover:border-accent/50">
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
