import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { BedDouble, Bath, Maximize, MapPin, Check, ArrowLeft } from 'lucide-react';
import { getPropertyBySlug } from '@/lib/queries/content';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { SITE } from '@/lib/constants';
export const revalidate = 60;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPropertyBySlug(slug);
  if (!p) return { title: 'Property not found' };
  return { title: p.title, description: p.description ?? undefined,
    openGraph: { title: p.title, description: p.description ?? '', images: p.images?.slice(0, 1) ?? [] } };
}
export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPropertyBySlug(slug);
  if (!p) notFound();
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Residence', name: p.title, description: p.description, image: p.images,
    address: { '@type': 'PostalAddress', addressLocality: p.city, addressCountry: p.country } };
  return (
    <article className="pt-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container">
        <Link href="/properties" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft className="h-4 w-4" /> Back to portfolio</Link>
        <div className="grid gap-3 md:grid-cols-4 md:grid-rows-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl md:col-span-2 md:row-span-2">
            <Image src={p.images?.[0] ?? 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200'} alt={p.title} fill priority sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
          </div>
          {(p.images ?? []).slice(1, 5).map((src, i) => (
            <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={src} alt={`${p.title} ${i + 2}`} fill sizes="25vw" className="object-cover" /></div>
          ))}
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3"><Badge className="capitalize">{p.type}</Badge><Badge className="capitalize">{p.status.replace('_', ' ')}</Badge></div>
            <h1 className="mt-4 font-display text-4xl font-semibold md:text-5xl">{p.title}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-muted"><MapPin className="h-4 w-4" /> {[p.location, p.city, p.country].filter(Boolean).join(', ')}</p>
            <div className="mt-8 flex flex-wrap gap-8 border-y border-border py-6">
              <div className="flex items-center gap-2"><BedDouble className="h-5 w-5 text-accent" /><span>{p.bedrooms} Bedrooms</span></div>
              <div className="flex items-center gap-2"><Bath className="h-5 w-5 text-accent" /><span>{p.bathrooms} Bathrooms</span></div>
              <div className="flex items-center gap-2"><Maximize className="h-5 w-5 text-accent" /><span>{p.area_sqft.toLocaleString()} ft²</span></div>
            </div>
            <h2 className="mt-8 font-display text-2xl font-semibold">About this residence</h2>
            <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
            {p.amenities?.length > 0 && (
              <>
                <h2 className="mt-8 font-display text-2xl font-semibold">Amenities</h2>
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {p.amenities.map((a) => (<li key={a} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-accent" /> {a}</li>))}
                </ul>
              </>
            )}
          </div>
          <aside className="lg:sticky lg:top-28 h-fit rounded-3xl border border-border bg-card p-7 shadow-soft">
            <p className="text-sm text-muted">Guide price</p>
            <p className="font-display text-4xl font-semibold">{formatCurrency(p.price, p.currency)}</p>
            <Link href="/#contact"><Button variant="accent" className="mt-6 w-full">Request a viewing</Button></Link>
            <Link href="/#contact"><Button variant="outline" className="mt-3 w-full">Speak to an advisor</Button></Link>
            <p className="mt-4 text-center text-xs text-muted">Powered by {SITE.name}</p>
          </aside>
        </div>
      </div>
    </article>
  );
}
