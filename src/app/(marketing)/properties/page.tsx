import type { Metadata } from 'next';
import { getAllProperties } from '@/lib/queries/content';
import { PropertyExplorer } from '@/components/sections/property-explorer';
export const revalidate = 60;
export const metadata: Metadata = { title: 'Properties', description: 'Browse our full portfolio of luxury residences for sale and rent.' };
export default async function PropertiesPage() {
  const properties = await getAllProperties();
  return (
    <div className="pt-32">
      <div className="container">
        <h1 className="font-display text-4xl font-semibold md:text-5xl">The Portfolio</h1>
        <p className="mt-3 max-w-xl text-muted">Filter the collection to find a residence that matches your story.</p>
      </div>
      <PropertyExplorer initial={properties} />
    </div>
  );
}
