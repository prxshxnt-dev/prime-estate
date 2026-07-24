'use client';
import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, BedDouble, Bath, Maximize, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn, formatCurrency } from '@/lib/utils';
import type { Property } from '@/types/database';
const TYPES = ['all', 'apartment', 'villa', 'penthouse', 'townhouse', 'land'] as const;
const PAGE = 9;
export function PropertyExplorer({ initial }: { initial: Property[] }) {
  const [q, setQ] = useState('');
  const [type, setType] = useState<(typeof TYPES)[number]>('all');
  const [visible, setVisible] = useState(PAGE);
  const filtered = useMemo(() => initial.filter((p) => {
    const matchesType = type === 'all' || p.type === type;
    const hay = `${p.title} ${p.location} ${p.city} ${p.country}`.toLowerCase();
    return matchesType && hay.includes(q.toLowerCase());
  }), [initial, q, type]);
  const shown = filtered.slice(0, visible);
  return (
    <div className="container py-12">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input value={q} onChange={(e) => { setQ(e.target.value); setVisible(PAGE); }} placeholder="Search by name or location…" className="pl-11" />
        </div>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button key={t} onClick={() => { setType(t); setVisible(PAGE); }}
              className={cn('rounded-full border px-4 py-1.5 text-sm capitalize transition-colors', type === t ? 'border-accent bg-accent text-black' : 'border-border text-muted hover:text-fg')}>{t}</button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: (i % PAGE) * 0.04 }}>
            <Link href={`/properties/${p.slug}`} className="group block overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-glow">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={p.images?.[0] ?? 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900'} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute bottom-3 left-4 font-display text-lg font-semibold text-white drop-shadow">{formatCurrency(p.price, p.currency)}</span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold group-hover:text-accent">{p.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-3.5 w-3.5" /> {[p.location, p.city].filter(Boolean).join(', ')}</p>
                <div className="mt-4 flex items-center gap-5 border-t border-border pt-4 text-sm text-muted">
                  <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" /> {p.bedrooms}</span>
                  <span className="flex items-center gap-1.5"><Bath className="h-4 w-4" /> {p.bathrooms}</span>
                  <span className="flex items-center gap-1.5"><Maximize className="h-4 w-4" /> {p.area_sqft.toLocaleString()} ft²</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      {shown.length === 0 && <p className="py-16 text-center text-muted">No properties match your search.</p>}
      {visible < filtered.length && <div className="mt-12 text-center"><Button variant="outline" onClick={() => setVisible((v) => v + PAGE)}>Load more</Button></div>}
    </div>
  );
}
