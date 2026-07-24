'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { saveSettings } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Input, Textarea, Label } from '@/components/ui/input';
import type { Appearance } from '@/types/database';
type Section = 'brand' | 'hero' | 'theme' | 'social' | 'layout';
const TABS: { id: Section; label: string }[] = [
  { id: 'brand', label: 'Brand' }, { id: 'hero', label: 'Hero' }, { id: 'theme', label: 'Theme' },
  { id: 'social', label: 'Social' }, { id: 'layout', label: 'Layout' },
];
export function AppearanceEditor({ initial }: { initial: Appearance }) {
  const router = useRouter();
  const [tab, setTab] = useState<Section>('brand');
  const [a, setA] = useState<Appearance>(initial);
  const [pending, start] = useTransition();
  function set<K extends keyof Appearance>(key: K, value: Appearance[K]) { setA((prev) => ({ ...prev, [key]: value })); }
  function save() { start(async () => { const res = await saveSettings('appearance', a); if (res?.error) { toast.error(res.error); return; } toast.success('Appearance saved — live now'); router.refresh(); }); }
  return (
    <div className="grid gap-6 lg:grid-cols-[180px_1fr]">
      <div className="flex gap-2 overflow-x-auto lg:flex-col">
        {TABS.map((t) => (<button key={t.id} onClick={() => setTab(t.id)} className={`rounded-xl px-4 py-2 text-left text-sm transition-colors ${tab === t.id ? 'bg-accent/10 font-medium text-accent' : 'text-muted hover:bg-card'}`}>{t.label}</button>))}
      </div>
      <div className="rounded-2xl border border-border bg-card p-6">
        {tab === 'brand' && (
          <div className="grid gap-4">
            <div><Label>Site name</Label><Input value={a.siteName} onChange={(e) => set('siteName', e.target.value)} /></div>
            <div><Label>Tagline</Label><Input value={a.tagline} onChange={(e) => set('tagline', e.target.value)} /></div>
            <div><Label>Logo URL</Label><Input value={a.logoUrl} onChange={(e) => set('logoUrl', e.target.value)} placeholder="https://…" /></div>
            <div><Label>Favicon URL</Label><Input value={a.faviconUrl} onChange={(e) => set('faviconUrl', e.target.value)} placeholder="https://…" /></div>
          </div>
        )}
        {tab === 'hero' && (
          <div className="grid gap-4">
            <div><Label>Eyebrow</Label><Input value={a.hero.eyebrow} onChange={(e) => set('hero', { ...a.hero, eyebrow: e.target.value })} /></div>
            <div><Label>Title</Label><Input value={a.hero.title} onChange={(e) => set('hero', { ...a.hero, title: e.target.value })} /></div>
            <div><Label>Subtitle</Label><Textarea value={a.hero.subtitle} onChange={(e) => set('hero', { ...a.hero, subtitle: e.target.value })} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>Primary button</Label><Input value={a.hero.primaryCta.label} onChange={(e) => set('hero', { ...a.hero, primaryCta: { ...a.hero.primaryCta, label: e.target.value } })} /></div>
              <div><Label>Secondary button</Label><Input value={a.hero.secondaryCta.label} onChange={(e) => set('hero', { ...a.hero, secondaryCta: { ...a.hero.secondaryCta, label: e.target.value } })} /></div>
            </div>
          </div>
        )}
        {tab === 'theme' && (
          <div className="grid gap-4">
            <p className="text-sm text-muted">Colors are RGB triplets, e.g. <code className="rounded bg-bg px-1">201 162 96</code>.</p>
            <div><Label>Brand color (RGB)</Label><Input value={a.theme.brand} onChange={(e) => set('theme', { ...a.theme, brand: e.target.value })} /></div>
            <div><Label>Accent color (RGB)</Label><Input value={a.theme.accent} onChange={(e) => set('theme', { ...a.theme, accent: e.target.value })} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>Display font</Label><Input value={a.fonts.display} onChange={(e) => set('fonts', { ...a.fonts, display: e.target.value })} /></div>
              <div><Label>Body font</Label><Input value={a.fonts.sans} onChange={(e) => set('fonts', { ...a.fonts, sans: e.target.value })} /></div>
            </div>
            <div className="mt-2 flex items-center gap-3"><span className="text-sm text-muted">Accent preview</span><span className="h-8 w-16 rounded-lg" style={{ background: `rgb(${a.theme.accent})` }} /></div>
          </div>
        )}
        {tab === 'social' && (
          <div className="grid gap-4">
            {['instagram', 'linkedin', 'x'].map((k) => (<div key={k}><Label className="capitalize">{k}</Label><Input value={a.social[k] ?? ''} onChange={(e) => set('social', { ...a.social, [k]: e.target.value })} placeholder="https://…" /></div>))}
          </div>
        )}
        {tab === 'layout' && (
          <div className="grid gap-4">
            <div><Label>Section order (one per line)</Label><Textarea value={a.sectionOrder.join('\n')} onChange={(e) => set('sectionOrder', e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))} className="font-mono text-xs" /></div>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={a.loader.enabled} onChange={(e) => set('loader', { ...a.loader, enabled: e.target.checked })} className="accent-[rgb(var(--accent))]" /> Page loader</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={a.cursor.enabled} onChange={(e) => set('cursor', { ...a.cursor, enabled: e.target.checked })} className="accent-[rgb(var(--accent))]" /> Custom cursor effect</label>
          </div>
        )}
        <div className="mt-6 flex gap-3 border-t border-border pt-6"><Button variant="accent" onClick={save} disabled={pending}>{pending ? 'Saving…' : 'Save changes'}</Button><Button variant="outline" onClick={() => setA(initial)}>Reset</Button></div>
      </div>
    </div>
  );
}
