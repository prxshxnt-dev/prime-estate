'use client';
import { useRef, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { upsertBlog } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Input, Textarea, Label } from '@/components/ui/input';
import { slugify } from '@/lib/utils';
export function BlogForm() {
  const router = useRouter();
  const ref = useRef<HTMLFormElement>(null);
  const [pending, start] = useTransition();
  function action(fd: FormData) { start(async () => { const res = await upsertBlog(fd); if (res?.error) { toast.error(res.error); return; } toast.success('Saved'); ref.current?.reset(); router.refresh(); }); }
  return (
    <form ref={ref} action={action} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label htmlFor="b-title">Title</Label><Input id="b-title" name="title" required onChange={(e) => { const s = document.getElementById('b-slug') as HTMLInputElement | null; if (s) s.value = slugify(e.target.value); }} /></div>
        <div><Label htmlFor="b-slug">Slug</Label><Input id="b-slug" name="slug" required /></div>
      </div>
      <div><Label htmlFor="b-excerpt">Excerpt</Label><Input id="b-excerpt" name="excerpt" /></div>
      <div><Label htmlFor="b-cover">Cover image URL</Label><Input id="b-cover" name="cover_image" placeholder="https://…" /></div>
      <div><Label htmlFor="b-content">Content (Markdown)</Label><Textarea id="b-content" name="content" className="min-h-40" /></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" className="accent-[rgb(var(--accent))]" /> Publish now</label>
      <Button type="submit" variant="accent" disabled={pending} className="w-fit">{pending ? 'Saving…' : 'Save post'}</Button>
    </form>
  );
}
