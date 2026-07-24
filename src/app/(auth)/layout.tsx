import Link from 'next/link';
import { Building2 } from 'lucide-react';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <h2 className="font-display text-4xl font-semibold leading-tight">Your next chapter begins with the right address.</h2>
          <p className="mt-3 max-w-md text-white/70">Join thousands of discerning buyers discovering the world&apos;s finest residences.</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <Link href="/" className="mb-8 flex items-center gap-2 font-display text-xl font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-black"><Building2 className="h-4 w-4" /></span>Prime Estate
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
