import { Counter } from '@/components/motion/counter';
import { Stagger, StaggerItem } from '@/components/motion/reveal';
const STATS = [
  { label: 'Properties sold', to: 1280, suffix: '+' },
  { label: 'Total value transacted', to: 4, prefix: '$', suffix: 'B+' },
  { label: 'Client satisfaction', to: 99, suffix: '%' },
  { label: 'Markets served', to: 24, suffix: '' },
];
export function Stats() {
  return (
    <section className="border-y border-border bg-card/30 py-16">
      <div className="container">
        <Stagger className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <p className="font-display text-4xl font-semibold text-fg md:text-5xl"><Counter to={s.to} prefix={s.prefix} suffix={s.suffix} /></p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
