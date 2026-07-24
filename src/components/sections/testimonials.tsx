'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Badge } from '@/components/ui/badge';
import type { Testimonial } from '@/types/database';
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge className="mx-auto">Client Stories</Badge>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Trusted by <span className="text-gradient">discerning buyers</span></h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <motion.figure key={t.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft">
              <Quote className="absolute right-6 top-6 h-8 w-8 text-accent/20" />
              <div className="flex gap-0.5 text-accent">{Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-fg/90">“{t.content}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                {t.avatar_url && <Image src={t.avatar_url} alt={t.name} width={44} height={44} className="h-11 w-11 rounded-full object-cover" />}
                <div><p className="text-sm font-semibold">{t.name}</p><p className="text-xs text-muted">{[t.role, t.company].filter(Boolean).join(' · ')}</p></div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
