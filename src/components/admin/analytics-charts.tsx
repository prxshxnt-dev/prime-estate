'use client';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
export function AnalyticsCharts({ byType, months }: { byType: { name: string; value: number }[]; months: { name: string; value: number }[] }) {
  const maxMonth = Math.max(1, ...months.map((m) => m.value));
  const totalType = Math.max(1, byType.reduce((a, b) => a + b.value, 0));
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <Card><CardContent className="pt-6">
        <h2 className="mb-6 font-semibold">Inquiries · last 6 months</h2>
        <div className="flex h-48 items-end gap-3">
          {months.map((m) => (
            <div key={m.name} className="flex flex-1 flex-col items-center gap-2">
              <motion.div initial={{ height: 0 }} animate={{ height: `${(m.value / maxMonth) * 100}%` }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-full rounded-t-lg bg-accent/80" style={{ minHeight: 4 }} />
              <span className="text-xs text-muted">{m.name}</span>
            </div>
          ))}
        </div>
      </CardContent></Card>
      <Card><CardContent className="pt-6">
        <h2 className="mb-6 font-semibold">Portfolio by type</h2>
        <div className="space-y-3">
          {byType.length === 0 && <p className="text-sm text-muted">No data yet.</p>}
          {byType.map((t) => (
            <div key={t.name}>
              <div className="mb-1 flex justify-between text-sm capitalize"><span>{t.name}</span><span className="text-muted">{t.value}</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-border"><motion.div initial={{ width: 0 }} animate={{ width: `${(t.value / totalType) * 100}%` }} transition={{ duration: 0.7 }} className="h-full rounded-full bg-accent" /></div>
            </div>
          ))}
        </div>
      </CardContent></Card>
    </div>
  );
}
