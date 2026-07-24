'use client';
import { useRef, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { upsertTestimonial } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Input, Textarea, Label } from '@/components/ui/input';
export function TestimonialForm() {
  const router = useRouter();
  const ref = useRef<HTMLFormElement>(null);
  const [pending, start] = useTransition();
  function action(fd: FormData) { start(async () => { const res = await upsertTestimonial(fd); if (res?.error) { toast.error(res.error); return; } toast.success('Saved'); ref.current?.reset(); router.refresh(); }); }
  return (
    <form ref={ref} action={action} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div><Label htmlFor="t-name">Name</Label><Input id="t-name" name="name" required /></div>
        <div><Label htmlFor="t-role">Role</Label><Input id="t-role" name="role" /></div>
        <div><Label htmlFor="t-company">Company</Label><Input id="t-company" name="company" /></div>
      </div>
      <div><Label htmlFor="t-content">Quote</Label><Textarea id="t-content" name="content" required /></div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div><Label htmlFor="t-avatar">Avatar URL</Label><Input id="t-avatar" name="avatar_url" placeholder="https://…" /></div>
        <div><Label htmlFor="t-rating">Rating</Label><Input id="t-rating" name="rating" type="number" min={1} max={5} defaultValue={5} /></div>
        <div><Label htmlFor="t-order">Order</Label><Input id="t-order" name="sort_order" type="number" defaultValue={0} /></div>
      </div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked className="accent-[rgb(var(--accent))]" /> Published</label>
      <Button type="submit" variant="accent" disabled={pending} className="w-fit">{pending ? 'Saving…' : 'Add testimonial'}</Button>
    </form>
  );
}
