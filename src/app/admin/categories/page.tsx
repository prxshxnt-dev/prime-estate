import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/admin/empty-state';
import { DeleteButton } from '@/components/admin/delete-button';
import { CategoryForm } from '@/components/admin/category-form';
import { deleteRow } from '@/app/admin/actions';
export const dynamic = 'force-dynamic';
interface Cat { id: string; name: string; slug: string; type: string; }
export default async function CategoriesPage() {
  const items = (await listRows('categories', { order: 'created_at' })) as Cat[];
  return (
    <div>
      <PageHeader title="Categories" description="Organize blogs and content." />
      <div className="mb-8 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 font-semibold">New category</h2><CategoryForm /></div>
      {items.length === 0 ? <EmptyState title="No categories yet" /> : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
              <div><p className="font-medium">{c.name}</p><p className="text-xs text-muted">/{c.slug} · {c.type}</p></div>
              <DeleteButton onDelete={async () => { 'use server'; return deleteRow('categories', c.id, '/admin/categories'); }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
