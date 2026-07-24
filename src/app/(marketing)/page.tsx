import { Hero } from '@/components/sections/hero';
import { Stats } from '@/components/sections/stats';
import { Properties } from '@/components/sections/properties';
import { Features } from '@/components/sections/features';
import { Testimonials } from '@/components/sections/testimonials';
import { Pricing } from '@/components/sections/pricing';
import { FAQ } from '@/components/sections/faq';
import { Contact } from '@/components/sections/contact';
import { getAppearance } from '@/lib/queries/settings';
import { getFeaturedProperties, getTestimonials, getFaqs, getPricing } from '@/lib/queries/content';
import { SITE } from '@/lib/constants';
export const revalidate = 60;
export default async function HomePage() {
  const [appearance, properties, testimonials, faqs, pricing] = await Promise.all([
    getAppearance(), getFeaturedProperties(6), getTestimonials(), getFaqs(), getPricing(),
  ]);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'RealEstateAgent',
    name: appearance.siteName, description: SITE.description, url: SITE.url, sameAs: Object.values(appearance.social),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero hero={appearance.hero} />
      <Stats />
      <Properties items={properties} />
      <Features />
      <Testimonials items={testimonials} />
      <Pricing plans={pricing} />
      <FAQ items={faqs} />
      <Contact />
    </>
  );
}
