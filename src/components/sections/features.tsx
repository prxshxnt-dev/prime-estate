import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Globe2, Scale, Gem, Headphones, LineChart } from 'lucide-react';
const FEATURES = [
  { icon: ShieldCheck, title: 'Vetted Provenance', desc: 'Every title, structure and design detail passes a rigorous 40-point review before listing.' },
  { icon: Globe2, title: 'Global Reach', desc: 'On-the-ground advisors across 24 markets, from Dubai to the Côte d\'Azur.' },
  { icon: Scale, title: 'Legal & Tax Liaison', desc: 'We navigate cross-border regulation so you can buy with complete confidence.' },
  { icon: Gem, title: 'Off-Market Access', desc: 'Signature members see the residences that never reach the public market.' },
  { icon: Headphones, title: '24/7 Concierge', desc: 'A dedicated advisor on call for viewings, paperwork, and post-purchase needs.' },
  { icon: LineChart, title: 'Market Intelligence', desc: 'Quarterly reports and bespoke valuations to time your move with precision.' },
];
export function Features() {
  return (
    <section id="features" className="border-y border-border bg-card/30 py-24 md:py-32">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge className="mx-auto">Why Prime Estate</Badge>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">White-glove service, <span className="text-gradient">end to end</span></h2>
          <p className="mt-4 text-muted">From first viewing to final signature, every detail is handled with quiet excellence.</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <StaggerItem key={f.title}>
              <div className="group h-full rounded-3xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-soft">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-black"><f.icon className="h-6 w-6" /></div>
                <h3 className="font-display text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
