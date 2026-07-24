'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { UploadCloud, File as FileIcon, Trash2, Copy } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { MediaItem } from '@/types/database';
export function MediaManager({ initial }: { initial: MediaItem[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [busy, setBusy] = useState(false);
  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    for (const file of Array.from(files)) {
      const path = `${user?.id ?? 'anon'}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_')}`;
      const { error: upErr } = await supabase.storage.from('media').upload(path, file, { upsert: false });
      if (upErr) { toast.error(`${file.name}: ${upErr.message}`); continue; }
      const { data: pub } = supabase.storage.from('media').getPublicUrl(path);
      const { data: row, error: insErr } = await supabase.from('media').insert({ name: file.name, url: pub.publicUrl, type: file.type, size: file.size, bucket: 'media', path, uploaded_by: user?.id ?? null }).select().single();
      if (insErr) { toast.error(insErr.message); continue; }
      setItems((prev) => [row as MediaItem, ...prev]);
    }
    setBusy(false); toast.success('Upload complete'); router.refresh();
  }
  async function remove(item: MediaItem) {
    const supabase = createClient();
    if (item.path) await supabase.storage.from(item.bucket ?? 'media').remove([item.path]);
    await supabase.from('media').delete().eq('id', item.id);
    setItems((prev) => prev.filter((i) => i.id !== item.id)); toast.success('Deleted');
  }
  return (
    <div>
      <label className="mb-6 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-card/40 py-12 text-center transition-colors hover:border-accent/50">
        <UploadCloud className="h-8 w-8 text-accent" />
        <span className="text-sm font-medium">{busy ? 'Uploading…' : 'Click to upload or drag files here'}</span>
        <span className="text-xs text-muted">Images, videos, PDFs, documents</span>
        <input type="file" multiple className="hidden" disabled={busy} onChange={(e) => onFiles(e.target.files)} accept="image/*,video/*,application/pdf,.doc,.docx,.svg" />
      </label>
      {items.length === 0 ? <p className="text-center text-sm text-muted">No media uploaded yet.</p> : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((m) => (
            <div key={m.id} className="group overflow-hidden rounded-2xl border border-border bg-card">
              <div className="relative aspect-square bg-bg">
                {m.type?.startsWith('image') ? <Image src={m.url} alt={m.name} fill sizes="25vw" className="object-cover" /> : <div className="grid h-full place-items-center text-muted"><FileIcon className="h-10 w-10" /></div>}
              </div>
              <div className="flex items-center justify-between gap-2 p-2">
                <span className="truncate text-xs" title={m.name}>{m.name}</span>
                <div className="flex shrink-0 gap-1">
                  <button onClick={() => { navigator.clipboard.writeText(m.url); toast.success('URL copied'); }} className="rounded p-1 hover:bg-bg" title="Copy URL"><Copy className="h-3.5 w-3.5" /></button>
                  <button onClick={() => remove(m)} className="rounded p-1 text-red-500 hover:bg-red-500/10" title="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
