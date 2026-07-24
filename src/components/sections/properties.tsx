import Image from 'next/image';
import Link from 'next/link';
import { BedDouble, Bath, Maximize, MapPin } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import type { Property } from '@/types/database';
function statusLabel(s: string) { return s === 'for_rent' ? 'For Rent' : s === 'sold' ? 'Sold' : 'For Sale'; }
export function Properties({ items }: { items: Property[] }) {
  return (
    <section id="properties" className="py-24 md:py-32">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge className="mx-auto">Featured Listings</Badge>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">A curated collection of <span className="text-gradient">exceptional homes</span></h2>
          <p className="mt-4 text-muted">Each residence is vetted against a 40-point quality and provenance review before it earns its place.</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <StaggerItem key={p.id}>
              <Link href={`/properties/${p.slug}`} className="group block overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-glow">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={p.images?.[0] ?? 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900'} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-black">{statusLabel(p.status)}</span>
                  <span className="absolute bottom-4 left-4 font-display text-xl font-semibold text-white">{formatCurrency(p.price, p.currency)}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-accent">{p.title}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-3.5 w-3.5" /> {[p.location, p.city].filter(Boolean).join(', ')}</p>
                  <div className="mt-4 flex items-center gap-5 border-t border-border pt-4 text-sm text-muted">
                    <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" /> {p.bedrooms}</span>
                    <span className="flex items-center gap-1.5"><Bath className="h-4 w-4" /> {p.bathrooms}</span>
                    <span className="flex items-center gap-1.5"><Maximize className="h-4 w-4" /> {p.area_sqft.toLocaleString()} ft²</span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        {items.length === 0 && <p className="mt-12 text-center text-muted">No featured properties yet — add some from the admin panel.</p>}
      </div>
    </section>
  );
}
