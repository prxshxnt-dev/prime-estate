'use client';
import { useTransition } from 'react';
import { toast } from 'sonner';
import { updateInquiryStatus } from '@/app/admin/actions';
const OPTIONS = ['new', 'in_progress', 'closed'];
export function InquiryStatus({ id, status }: { id: string; status: string }) {
  const [pending, start] = useTransition();
  return (
    <select defaultValue={status} disabled={pending} onChange={(e) => start(async () => { const res = await updateInquiryStatus(id, e.target.value); if (res?.error) toast.error(res.error); else toast.success('Updated'); })}
      className="rounded-lg border border-border bg-card/60 px-2 py-1 text-xs capitalize">{OPTIONS.map((o) => <option key={o} value={o}>{o.replace('_', ' ')}</option>)}</select>
  );
}
