import Link from 'next/link';
import { Button } from '@/components/ui/button';
export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-display text-8xl font-semibold text-accent">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold">Page not found</h1>
        <p className="mt-2 text-muted">The page you are looking for has moved or never existed.</p>
        <Link href="/"><Button variant="accent" className="mt-6">Back home</Button></Link>
      </div>
    </div>
  );
}
