import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PageHeader } from '@/components/admin/page-header';
import { PropertyForm } from '@/components/admin/property-form';
import type { Property } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from('properties').select('*').eq('id', id).single();
  if (!data) notFound();
  return (<div><PageHeader title="Edit property" description="Update this listing." /><PropertyForm property={data as Property} /></div>);
}
