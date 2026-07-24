import Link from 'next/link';
import Image from 'next/image';
import { Plus, Pencil, Star } from 'lucide-react';
import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/admin/empty-state';
import { DeleteButton } from '@/components/admin/delete-button';
import { Button } from '@/components/ui/button';
import { deleteProperty } from '@/app/admin/actions';
import { formatCurrency } from '@/lib/utils';
import type { Property } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function AdminProperties() {
  const items = (await listRows('properties', { order: 'created_at' })) as Property[];
  return (
    <div>
      <PageHeader title="Properties" description="Manage your portfolio listings." action={<Link href="/admin/properties/new"><Button variant="accent"><Plus className="h-4 w-4" /> New property</Button></Link>} />
      {items.length === 0 ? <EmptyState title="No properties" hint="Create your first listing." /> : (
        <div className="overflow-hidden rounded-2xl border border-border"><div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-card/60 text-left text-muted"><tr><th className="px-4 py-3 font-medium">Property</th><th className="px-4 py-3 font-medium">Price</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Flags</th><th className="px-4 py-3 text-right font-medium">Actions</th></tr></thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="px-4 py-3"><div className="flex items-center gap-3">
                    <Image src={p.images?.[0] ?? 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=200'} alt="" width={48} height={36} className="h-9 w-12 rounded-md object-cover" />
                    <div><p className="font-medium">{p.title}</p><p className="text-xs text-muted">{[p.city, p.country].filter(Boolean).join(', ')}</p></div>
                  </div></td>
                  <td className="px-4 py-3">{formatCurrency(p.price, p.currency)}</td>
                  <td className="px-4 py-3 capitalize">{p.status.replace('_', ' ')}</td>
                  <td className="px-4 py-3"><div className="flex gap-2">{p.featured && <span className="inline-flex items-center gap-1 text-xs text-accent"><Star className="h-3 w-3 fill-current" /> Featured</span>}{!p.published && <span className="text-xs text-muted">Draft</span>}</div></td>
                  <td className="px-4 py-3"><div className="flex items-center justify-end gap-2">
                    <Link href={`/admin/properties/${p.id}`} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-muted hover:bg-card hover:text-fg"><Pencil className="h-3.5 w-3.5" /> Edit</Link>
                    <DeleteButton onDelete={async () => { 'use server'; return deleteProperty(p.id); }} />
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div></div>
      )}
    </div>
  );
}
