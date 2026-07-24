import { listRows } from '@/lib/queries/admin';
import { PageHeader } from '@/components/admin/page-header';
import { MediaManager } from '@/components/admin/media-manager';
import type { MediaItem } from '@/types/database';
export const dynamic = 'force-dynamic';
export default async function MediaPage() {
  const items = (await listRows('media', { order: 'created_at' })) as MediaItem[];
  return (
    <div>
      <PageHeader title="Media Library" description="Upload and manage images, videos, PDFs and documents in Supabase Storage." />
      <MediaManager initial={items} />
    </div>
  );
}
