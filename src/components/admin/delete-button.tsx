'use client';
import { useState, useTransition } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
export function DeleteButton({ onDelete, label = 'Delete' }: { onDelete: () => Promise<{ error?: string; ok?: boolean }>; label?: string }) {
  const [confirm, setConfirm] = useState(false);
  const [pending, start] = useTransition();
  function handle() {
    if (!confirm) { setConfirm(true); setTimeout(() => setConfirm(false), 3000); return; }
    start(async () => {
      const res = await onDelete();
      if (res?.error) toast.error(res.error); else toast.success('Deleted');
      setConfirm(false);
    });
  }
  return (
    <button onClick={handle} disabled={pending}
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${confirm ? 'bg-red-500 text-white' : 'text-muted hover:bg-red-500/10 hover:text-red-500'}`}>
      <Trash2 className="h-3.5 w-3.5" /> {pending ? '…' : confirm ? 'Confirm?' : label}
    </button>
  );
}
