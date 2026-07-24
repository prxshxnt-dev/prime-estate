import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/admin/empty-state';
import { DeleteButton } from '@/components/admin/delete-button';
import { TestimonialForm } from '@/components/admin/testimonial-form';
import { deleteRow } from '@/app/admin/actions';
import type { Testimonial } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function TestimonialsPage() {
  const items = (await listRows('testimonials', { order: 'sort_order', asc: true })) as Testimonial[];
  return (
    <div>
      <PageHeader title="Testimonials" description="Curate the client stories shown on your site." />
      <div className="mb-8 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 font-semibold">Add testimonial</h2><TestimonialForm /></div>
      {items.length === 0 ? <EmptyState title="No testimonials yet" /> : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((t) => (
            <div key={t.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-start justify-between"><div><p className="font-medium">{t.name}</p><p className="text-xs text-muted">{[t.role, t.company].filter(Boolean).join(' · ')}</p></div>
                <DeleteButton onDelete={async () => { 'use server'; return deleteRow('testimonials', t.id, '/admin/testimonials'); }} /></div>
              <p className="mt-3 text-sm text-muted">“{t.content}”</p>
              {!t.published && <span className="mt-2 inline-block text-xs text-muted">Hidden</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
