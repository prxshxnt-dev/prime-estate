import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/admin/empty-state';
import { DeleteButton } from '@/components/admin/delete-button';
import { FaqForm } from '@/components/admin/faq-form';
import { deleteRow } from '@/app/admin/actions';
import type { Faq } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function FaqsPage() {
  const items = (await listRows('faqs', { order: 'sort_order', asc: true })) as Faq[];
  return (
    <div>
      <PageHeader title="FAQs" description="Manage the questions shown on your landing page." />
      <div className="mb-8 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 font-semibold">Add FAQ</h2><FaqForm /></div>
      {items.length === 0 ? <EmptyState title="No FAQs yet" /> : (
        <div className="space-y-3">
          {items.map((f) => (
            <div key={f.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-4"><div><p className="font-medium">{f.question}</p><p className="mt-1 text-sm text-muted">{f.answer}</p></div>
                <DeleteButton onDelete={async () => { 'use server'; return deleteRow('faqs', f.id, '/admin/faqs'); }} /></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
