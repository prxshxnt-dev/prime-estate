import type { Appearance } from '@/types/database';
export const DEFAULT_APPEARANCE: Appearance = {
  siteName: 'Prime Estate', tagline: 'Luxury living, curated.', logoUrl: '', faviconUrl: '',
  theme: { brand: '16 24 40', accent: '201 162 96', radius: '1rem' },
  fonts: { display: 'Playfair Display', sans: 'Inter' },
  hero: {
    eyebrow: 'Premium Collection', title: 'Find a home worthy of your story',
    subtitle: 'An award-winning portfolio of exceptional residences across the world\'s most coveted addresses.',
    primaryCta: { label: 'Explore Properties', href: '#properties' },
    secondaryCta: { label: 'Talk to an Advisor', href: '#contact' },
  },
  social: { instagram: 'https://instagram.com', linkedin: 'https://linkedin.com', x: 'https://x.com' },
  loader: { enabled: true, style: 'minimal' }, cursor: { enabled: true },
  sectionOrder: ['hero', 'stats', 'properties', 'features', 'testimonials', 'pricing', 'faq', 'contact'],
};
