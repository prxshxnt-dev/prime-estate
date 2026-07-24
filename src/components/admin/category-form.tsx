'use client';
import { useRef, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { upsertCategory } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { slugify } from '@/lib/utils';
export function CategoryForm() {
  const router = useRouter();
  const ref = useRef<HTMLFormElement>(null);
  const [pending, start] = useTransition();
  function action(fd: FormData) { start(async () => { const res = await upsertCategory(fd); if (res?.error) { toast.error(res.error); return; } toast.success('Saved'); ref.current?.reset(); router.refresh(); }); }
  return (
    <form ref={ref} action={action} className="flex flex-wrap items-end gap-4">
      <div><Label htmlFor="c-name">Name</Label><Input id="c-name" name="name" required onChange={(e) => { const s = document.getElementById('c-slug') as HTMLInputElement | null; if (s) s.value = slugify(e.target.value); }} /></div>
      <div><Label htmlFor="c-slug">Slug</Label><Input id="c-slug" name="slug" required /></div>
      <div><Label htmlFor="c-type">Type</Label><select id="c-type" name="type" className="h-11 rounded-xl border border-border bg-card/60 px-3 text-sm"><option value="blog">blog</option><option value="property">property</option></select></div>
      <Button type="submit" variant="accent" disabled={pending}>{pending ? 'Saving…' : 'Add'}</Button>
    </form>
  );
}
