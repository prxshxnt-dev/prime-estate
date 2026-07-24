import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/admin/empty-state';
import { DeleteButton } from '@/components/admin/delete-button';
import { BlogForm } from '@/components/admin/blog-form';
import { deleteRow } from '@/app/admin/actions';
import { formatDate } from '@/lib/utils';
export const dynamic = 'force-dynamic';
interface Post { id: string; title: string; slug: string; excerpt: string | null; published: boolean; created_at: string; }
export default async function BlogsPage() {
  const items = (await listRows('blog_posts', { order: 'created_at' })) as Post[];
  return (
    <div>
      <PageHeader title="Blogs" description="Write and publish articles." />
      <div className="mb-8 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 font-semibold">New post</h2><BlogForm /></div>
      {items.length === 0 ? <EmptyState title="No posts yet" /> : (
        <div className="space-y-3">
          {items.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-5">
              <div><p className="font-medium">{p.title} {!p.published && <span className="ml-2 text-xs text-muted">Draft</span>}</p><p className="text-xs text-muted">/{p.slug} · {formatDate(p.created_at)}</p></div>
              <DeleteButton onDelete={async () => { 'use server'; return deleteRow('blog_posts', p.id, '/admin/blogs'); }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
