import { PageHeader } from '@/components/admin/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';
const PAGES = [
  { title: 'Home', path: '/', desc: 'Landing page with all premium sections.' },
  { title: 'Properties', path: '/properties', desc: 'Full searchable portfolio.' },
  { title: 'Sign in', path: '/login', desc: 'Authentication entry point.' },
  { title: 'Sign up', path: '/signup', desc: 'Account creation with email verification.' },
  { title: 'Dashboard', path: '/dashboard', desc: 'Authenticated user area.' },
];
export default function PagesAdmin() {
  return (
    <div>
      <PageHeader title="Pages" description="Your site's pages. Edit content blocks via Appearance and Content sections." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PAGES.map((p) => (
          <Card key={p.path}><CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div><h3 className="font-semibold">{p.title}</h3><p className="mt-1 text-sm text-muted">{p.desc}</p><code className="mt-2 inline-block rounded bg-bg px-2 py-0.5 text-xs">{p.path}</code></div>
              <Link href={p.path} target="_blank" className="text-muted hover:text-accent"><ExternalLink className="h-4 w-4" /></Link>
            </div>
          </CardContent></Card>
        ))}
      </div>
    </div>
  );
}
