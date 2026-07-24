'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Appearance } from '@/types/database';
const IMAGES = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900',
];
export function Hero({ hero }: { hero: Appearance['hero'] }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.18),transparent)] blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgb(var(--accent)/0.06),transparent,rgb(var(--brand)/0.05))] bg-[length:200%_200%] animate-gradient-pan" />
      </div>
      <div className="container grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> {hero.eyebrow}
            </span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            {hero.title.split(' ').slice(0, -2).join(' ')}{' '}
            <span className="text-gradient animate-gradient-pan">{hero.title.split(' ').slice(-2).join(' ')}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.16 }} className="mt-6 max-w-xl text-lg text-muted">
            {hero.subtitle}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24 }} className="mt-9 flex flex-wrap gap-3">
            <Link href={hero.primaryCta.href}><Button variant="accent" size="lg" className="group">{hero.primaryCta.label}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Button></Link>
            <Link href={hero.secondaryCta.href}><Button variant="outline" size="lg">{hero.secondaryCta.label}</Button></Link>
          </motion.div>
        </div>
        <div className="relative grid grid-cols-2 gap-4">
          {IMAGES.map((src, i) => (
            <motion.div key={src} initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -8 }}
              className={`relative overflow-hidden rounded-3xl border border-border ${i % 2 === 1 ? 'mt-8' : ''}`}>
              <Image src={src} alt="Luxury residence" width={440} height={560} className="h-full w-full object-cover" sizes="(max-width:1024px) 50vw, 22vw" priority={i < 2} />
            </motion.div>
          ))}
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent/10 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
