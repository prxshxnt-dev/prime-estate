import Link from 'next/link';
import { Building2, Instagram, Linkedin, Twitter } from 'lucide-react';
import { SITE } from '@/lib/constants';
export function Footer({ siteName = 'Prime Estate', social = {} as Record<string, string> }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border bg-card/40">
      <div className="container grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-black"><Building2 className="h-4 w-4" /></span>
            {siteName}
          </Link>
          <p className="mt-4 max-w-sm text-sm text-muted">{SITE.description}</p>
          <div className="mt-6 flex gap-3">
            {social.instagram && <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-accent/60" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>}
            {social.linkedin && <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-accent/60" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>}
            {social.x && <a href={social.x} target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-accent/60" aria-label="X"><Twitter className="h-4 w-4" /></a>}
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold">Explore</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/#properties" className="hover:text-fg">Properties</Link></li>
            <li><Link href="/#pricing" className="hover:text-fg">Pricing</Link></li>
            <li><Link href="/#testimonials" className="hover:text-fg">Stories</Link></li>
            <li><Link href="/#faq" className="hover:text-fg">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold">Company</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/#contact" className="hover:text-fg">Contact</Link></li>
            <li><Link href="/login" className="hover:text-fg">Sign in</Link></li>
            <li><Link href="/signup" className="hover:text-fg">Get started</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-sm text-muted sm:flex-row">
          <p>© {year} {siteName}. All rights reserved.</p>
          <p>Developed by{' '}
            <a href={SITE.developer.portfolio} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline-offset-4 hover:underline">{SITE.developer.name}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
