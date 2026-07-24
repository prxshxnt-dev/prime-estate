'use client';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { saveSettings } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Input, Textarea, Label } from '@/components/ui/input';
export function SeoForm({ initial }: { initial: Record<string, string> }) {
  const [v, setV] = useState({
    metaTitle: initial.metaTitle ?? 'Prime Estate — Luxury Real Estate',
    metaDescription: initial.metaDescription ?? '', ogImage: initial.ogImage ?? '',
    twitterHandle: initial.twitterHandle ?? '', keywords: initial.keywords ?? 'luxury real estate, premium properties',
  });
  const [pending, start] = useTransition();
  function save() { start(async () => { const res = await saveSettings('seo', v); if (res?.error) { toast.error(res.error); return; } toast.success('SEO settings saved'); }); }
  return (
    <div className="grid max-w-2xl gap-4 rounded-2xl border border-border bg-card p-6">
      <div><Label>Meta title</Label><Input value={v.metaTitle} onChange={(e) => setV({ ...v, metaTitle: e.target.value })} /></div>
      <div><Label>Meta description</Label><Textarea value={v.metaDescription} onChange={(e) => setV({ ...v, metaDescription: e.target.value })} /></div>
      <div><Label>Keywords (comma-separated)</Label><Input value={v.keywords} onChange={(e) => setV({ ...v, keywords: e.target.value })} /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label>OG image URL</Label><Input value={v.ogImage} onChange={(e) => setV({ ...v, ogImage: e.target.value })} placeholder="https://…" /></div>
        <div><Label>Twitter handle</Label><Input value={v.twitterHandle} onChange={(e) => setV({ ...v, twitterHandle: e.target.value })} placeholder="@handle" /></div>
      </div>
      <Button variant="accent" onClick={save} disabled={pending} className="w-fit">{pending ? 'Saving…' : 'Save SEO settings'}</Button>
    </div>
  );
}
