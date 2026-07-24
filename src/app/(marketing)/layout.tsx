import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { ScrollProgress } from '@/components/site/scroll-progress';
import { CommandPalette } from '@/components/site/command-palette';
import { getAppearance } from '@/lib/queries/settings';
export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const a = await getAppearance();
  return (
    <>
      <ScrollProgress />
      <CommandPalette />
      <Navbar siteName={a.siteName} />
      <main>{children}</main>
      <Footer siteName={a.siteName} social={a.social} />
    </>
  );
}
