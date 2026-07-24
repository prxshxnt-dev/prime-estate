'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Badge } from '@/components/ui/badge';
import type { Faq } from '@/types/database';
export function FAQ({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  if (!items.length) return null;
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <Badge>FAQ</Badge>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Questions, <span className="text-gradient">answered</span></h2>
          <p className="mt-4 text-muted">Everything you need to know before you begin. Still curious? Reach out anytime.</p>
        </Reveal>
        <div className="divide-y divide-border rounded-3xl border border-border bg-card">
          {items.map((f) => {
            const isOpen = open === f.id;
            return (
              <div key={f.id} className="px-6">
                <button onClick={() => setOpen(isOpen ? null : f.id)} className="flex w-full items-center justify-between gap-4 py-5 text-left">
                  <span className="font-medium">{f.question}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0 text-accent"><Plus className="h-5 w-5" /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <p className="pb-5 text-sm leading-relaxed text-muted">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
