import Link from 'next/link';
import { Check } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn, formatCurrency } from '@/lib/utils';
import type { PricingPlan } from '@/types/database';
export function Pricing({ plans }: { plans: PricingPlan[] }) {
  if (!plans.length) return null;
  return (
    <section id="pricing" className="border-y border-border bg-card/30 py-24 md:py-32">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge className="mx-auto">Membership</Badge>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Choose your <span className="text-gradient">level of access</span></h2>
          <p className="mt-4 text-muted">Transparent pricing. Cancel anytime. No hidden fees, ever.</p>
        </Reveal>
        <Stagger className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3" gap={0.1}>
          {plans.map((plan) => (
            <StaggerItem key={plan.id}>
              <div className={cn('relative flex h-full flex-col rounded-3xl border p-8 transition-all hover:-translate-y-1',
                plan.highlighted ? 'border-accent bg-card shadow-glow md:scale-[1.04]' : 'border-border bg-card shadow-soft')}>
                {plan.highlighted && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-semibold text-black">Most Popular</span>}
                <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted">{plan.description}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="font-display text-4xl font-semibold">{plan.price === 0 ? 'Free' : formatCurrency(plan.price)}</span>
                  {plan.price > 0 && <span className="mb-1 text-sm text-muted">/{plan.interval}</span>}
                </div>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {plan.features.map((f) => (<li key={f} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> <span>{f}</span></li>))}
                </ul>
                <Link href="/#contact" className="mt-8"><Button variant={plan.highlighted ? 'accent' : 'outline'} className="w-full">{plan.cta_label}</Button></Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
