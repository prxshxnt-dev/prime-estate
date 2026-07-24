import { getAdminMetrics, listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { StatCard } from '@/components/admin/stat-card';
import { AnalyticsCharts } from '@/components/admin/analytics-charts';
import type { Property, Inquiry } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function AnalyticsPage() {
  const [metrics, properties, inquiries] = await Promise.all([
    getAdminMetrics(),
    listRows('properties', { order: 'created_at', limit: 200 }) as Promise<Property[]>,
    listRows('inquiries', { order: 'created_at', limit: 500 }) as Promise<Inquiry[]>,
  ]);
  const byType = Object.entries(properties.reduce<Record<string, number>>((acc, p) => { acc[p.type] = (acc[p.type] ?? 0) + 1; return acc; }, {})).map(([name, value]) => ({ name, value }));
  const months: { name: string; value: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(); d.setMonth(d.getMonth() - i);
    const value = inquiries.filter((q) => { const c = new Date(q.created_at); return c.getMonth() === d.getMonth() && c.getFullYear() === d.getFullYear(); }).length;
    months.push({ name: d.toLocaleString('en', { month: 'short' }), value });
  }
  return (
    <div>
      <PageHeader title="Analytics" description="Understand what is driving engagement." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total properties" value={metrics.properties} />
        <StatCard label="Total inquiries" value={metrics.inquiries} />
        <StatCard label="Handled rate" value={`${metrics.inquiries ? Math.round(((metrics.inquiries - metrics.newInquiries) / metrics.inquiries) * 100) : 0}%`} />
        <StatCard label="Subscribers" value={metrics.subscribers} />
      </div>
      <AnalyticsCharts byType={byType} months={months} />
    </div>
  );
}
