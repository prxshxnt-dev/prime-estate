'use client';
import { useRef, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { upsertFaq } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Input, Textarea, Label } from '@/components/ui/input';
export function FaqForm() {
  const router = useRouter();
  const ref = useRef<HTMLFormElement>(null);
  const [pending, start] = useTransition();
  function action(fd: FormData) { start(async () => { const res = await upsertFaq(fd); if (res?.error) { toast.error(res.error); return; } toast.success('Saved'); ref.current?.reset(); router.refresh(); }); }
  return (
    <form ref={ref} action={action} className="grid gap-4">
      <div><Label htmlFor="q">Question</Label><Input id="q" name="question" required /></div>
      <div><Label htmlFor="a">Answer</Label><Textarea id="a" name="answer" required /></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><Label htmlFor="cat">Category</Label><Input id="cat" name="category" defaultValue="general" /></div><div><Label htmlFor="o">Order</Label><Input id="o" name="sort_order" type="number" defaultValue={0} /></div></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked className="accent-[rgb(var(--accent))]" /> Published</label>
      <Button type="submit" variant="accent" disabled={pending} className="w-fit">{pending ? 'Saving…' : 'Add FAQ'}</Button>
    </form>
  );
}
