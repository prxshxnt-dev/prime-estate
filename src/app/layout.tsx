import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/providers/theme-provider';
import { QueryProvider } from '@/providers/query-provider';
import { AuthProvider } from '@/hooks/use-auth';
import { ThemeStyle } from '@/components/site/theme-style';
import { Toaster } from 'sonner';
import { SITE } from '@/lib/constants';
import { getAppearance } from '@/lib/queries/settings';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

export async function generateMetadata(): Promise<Metadata> {
  const a = await getAppearance();
  const name = a?.siteName ?? SITE.name;
  return {
    metadataBase: new URL(SITE.url),
    title: { default: `${name} — Luxury Real Estate`, template: `%s · ${name}` },
    description: a?.hero?.subtitle ?? SITE.description,
    keywords: ['luxury real estate', 'premium properties', 'villas', 'penthouses'],
    authors: [{ name: SITE.developer.name, url: SITE.developer.portfolio }],
    openGraph: { type: 'website', siteName: name, title: name, description: SITE.description, url: SITE.url },
    twitter: { card: 'summary_large_image', title: name, description: SITE.description },
    robots: { index: true, follow: true },
    alternates: { canonical: SITE.url },
  };
}
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafc' },
    { media: '(prefers-color-scheme: dark)', color: '#08080f' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <head><ThemeStyle /></head>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <QueryProvider>
            <AuthProvider>
              {children}
              <Toaster position="top-center" richColors closeButton />
            </AuthProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
