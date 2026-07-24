'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { Download, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
const TABLES = ['properties', 'testimonials', 'faqs', 'pricing_plans', 'inquiries', 'blog_posts', 'categories'];
export function DataTools() {
  const [busy, setBusy] = useState(false);
  async function exportData(table: string) {
    setBusy(true);
    const res = await fetch(`/api/admin/export?table=${table}`);
    if (!res.ok) { toast.error('Export failed'); setBusy(false); return; }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const aEl = document.createElement('a'); aEl.href = url; aEl.download = `${table}-${Date.now()}.json`; aEl.click();
    URL.revokeObjectURL(url); setBusy(false); toast.success(`Exported ${table}`);
  }
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h2 className="flex items-center gap-2 font-semibold"><Database className="h-4 w-4 text-accent" /> Backup & Export</h2>
      <p className="mt-1 text-sm text-muted">Download any table as JSON. Restore by importing via Supabase or the SQL editor.</p>
      <div className="mt-4 flex flex-wrap gap-2">{TABLES.map((t) => (<Button key={t} variant="outline" size="sm" disabled={busy} onClick={() => exportData(t)}><Download className="h-3.5 w-3.5" /> {t}</Button>))}</div>
    </div>
  );
}
