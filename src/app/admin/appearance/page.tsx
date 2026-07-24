import { getAppearance } from '@/lib/queries/settings';
import { PageHeader } from '@/components/admin/page-header';
import { AppearanceEditor } from '@/components/admin/appearance-editor';
export const dynamic = 'force-dynamic';
export default async function AppearancePage() {
  const appearance = await getAppearance();
  return (
    <div>
      <PageHeader title="Appearance" description="Customize your site without touching code. Changes go live on save." />
      <AppearanceEditor initial={appearance} />
    </div>
  );
}
