'use client';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { upsertProperty } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Input, Textarea, Label } from '@/components/ui/input';
import { slugify } from '@/lib/utils';
import type { Property } from '@/types/database';
export function PropertyForm({ property }: { property?: Property }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  function action(formData: FormData) {
    start(async () => {
      const res = await upsertProperty(formData);
      if (res?.error) { toast.error(res.error); return; }
      toast.success(property ? 'Property updated' : 'Property created');
      router.push('/admin/properties'); router.refresh();
    });
  }
  return (
    <form action={action} className="grid max-w-3xl gap-5">
      {property && <input type="hidden" name="id" defaultValue={property.id} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <div><Label htmlFor="title">Title</Label><Input id="title" name="title" defaultValue={property?.title} onChange={(e) => { const s = document.getElementById('slug') as HTMLInputElement | null; if (s && !property) s.value = slugify(e.target.value); }} required /></div>
        <div><Label htmlFor="slug">Slug</Label><Input id="slug" name="slug" defaultValue={property?.slug} required /></div>
      </div>
      <div><Label htmlFor="description">Description</Label><Textarea id="description" name="description" defaultValue={property?.description ?? ''} /></div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div><Label htmlFor="price">Price</Label><Input id="price" name="price" type="number" step="any" defaultValue={property?.price} required /></div>
        <div><Label htmlFor="currency">Currency</Label><Input id="currency" name="currency" defaultValue={property?.currency ?? 'USD'} /></div>
        <div><Label htmlFor="type">Type</Label><select id="type" name="type" defaultValue={property?.type ?? 'apartment'} className="h-11 w-full rounded-xl border border-border bg-card/60 px-3 text-sm">{['apartment','villa','penthouse','townhouse','land'].map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div><Label htmlFor="location">Location</Label><Input id="location" name="location" defaultValue={property?.location ?? ''} /></div>
        <div><Label htmlFor="city">City</Label><Input id="city" name="city" defaultValue={property?.city ?? ''} /></div>
        <div><Label htmlFor="country">Country</Label><Input id="country" name="country" defaultValue={property?.country ?? ''} /></div>
      </div>
      <div className="grid gap-5 sm:grid-cols-4">
        <div><Label htmlFor="bedrooms">Beds</Label><Input id="bedrooms" name="bedrooms" type="number" defaultValue={property?.bedrooms ?? 0} /></div>
        <div><Label htmlFor="bathrooms">Baths</Label><Input id="bathrooms" name="bathrooms" type="number" defaultValue={property?.bathrooms ?? 0} /></div>
        <div><Label htmlFor="area_sqft">Area (ft²)</Label><Input id="area_sqft" name="area_sqft" type="number" defaultValue={property?.area_sqft ?? 0} /></div>
        <div><Label htmlFor="status">Status</Label><select id="status" name="status" defaultValue={property?.status ?? 'for_sale'} className="h-11 w-full rounded-xl border border-border bg-card/60 px-3 text-sm">{['for_sale','for_rent','sold'].map((t) => <option key={t} value={t}>{t.replace('_',' ')}</option>)}</select></div>
      </div>
      <div><Label htmlFor="images">Image URLs (one per line)</Label><Textarea id="images" name="images" defaultValue={(property?.images ?? []).join('\n')} placeholder="https://…" /></div>
      <div><Label htmlFor="amenities">Amenities (comma-separated)</Label><Input id="amenities" name="amenities" defaultValue={(property?.amenities ?? []).join(', ')} /></div>
      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="featured" defaultChecked={property?.featured} className="accent-[rgb(var(--accent))]" /> Featured</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={property?.published ?? true} className="accent-[rgb(var(--accent))]" /> Published</label>
      </div>
      <div className="flex gap-3"><Button type="submit" variant="accent" disabled={pending}>{pending ? 'Saving…' : property ? 'Save changes' : 'Create property'}</Button><Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button></div>
    </form>
  );
}
