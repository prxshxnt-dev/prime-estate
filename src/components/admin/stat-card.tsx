import type { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';
export function StatCard({ label, value, icon, hint }: { label: string; value: ReactNode; icon?: ReactNode; hint?: string }) {
  return (
    <Card><CardContent className="flex items-start justify-between pt-6">
      <div><p className="text-sm text-muted">{label}</p><p className="mt-1 font-display text-3xl font-semibold">{value}</p>{hint && <p className="mt-1 text-xs text-muted">{hint}</p>}</div>
      {icon && <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">{icon}</span>}
    </CardContent></Card>
  );
}
