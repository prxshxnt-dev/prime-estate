-- PRIME ESTATE — seed data (run after 0001_init.sql)
insert into public.site_settings (key, value) values
('appearance', '{
  "siteName": "Prime Estate", "tagline": "Luxury living, curated.", "logoUrl": "", "faviconUrl": "",
  "theme": { "brand": "16 24 40", "accent": "201 162 96", "radius": "1rem" },
  "fonts": { "display": "Playfair Display", "sans": "Inter" },
  "hero": {
    "eyebrow": "Premium Collection", "title": "Find a home worthy of your story",
    "subtitle": "An award-winning portfolio of exceptional residences across the world''s most coveted addresses.",
    "primaryCta": { "label": "Explore Properties", "href": "#properties" },
    "secondaryCta": { "label": "Talk to an Advisor", "href": "#contact" }
  },
  "social": { "instagram": "https://instagram.com", "linkedin": "https://linkedin.com", "x": "https://x.com" },
  "loader": { "enabled": true, "style": "minimal" }, "cursor": { "enabled": true },
  "sectionOrder": ["hero","stats","properties","features","testimonials","pricing","faq","contact"]
}'::jsonb) on conflict (key) do nothing;

insert into public.properties (title, slug, description, price, location, city, country, bedrooms, bathrooms, area_sqft, type, status, featured, images, amenities) values
('Azure Skyline Penthouse','azure-skyline-penthouse','A full-floor penthouse wrapped in floor-to-ceiling glass with panoramic harbour views, a private infinity terrace, and bespoke Italian interiors.',4850000,'Marina District','Dubai','UAE',4,5,6200,'penthouse','for_sale',true,'["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200"]','["Infinity pool","Private elevator","Smart home","Concierge","Wine cellar"]'),
('Olive Grove Villa','olive-grove-villa','A serene Mediterranean villa set among century-old olive trees, featuring a heated lap pool, outdoor kitchen, and a sun-drenched courtyard.',3200000,'Costa Brava','Girona','Spain',5,4,5400,'villa','for_sale',true,'["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200","https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200"]','["Lap pool","Olive orchard","Outdoor kitchen","Solar","Guest house"]'),
('The Glass House','the-glass-house','An architectural icon of light and transparency, cantilevered over a private ravine with seamless indoor-outdoor living.',2750000,'Hollywood Hills','Los Angeles','USA',3,4,3800,'villa','for_sale',true,'["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"]','["Infinity edge pool","Home theater","Gym","Smart glass","3-car garage"]'),
('Harbour Loft 21','harbour-loft-21','A converted warehouse loft with soaring ceilings, exposed steel, and curated industrial-luxe finishes steps from the waterfront.',1450000,'Wapping','London','UK',2,2,1900,'apartment','for_rent',false,'["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200"]','["Concierge","Gym","River views","Parking"]'),
('Cedar Ridge Estate','cedar-ridge-estate','A gated mountain estate with reclaimed timber, a chef''s kitchen, spa wing, and uninterrupted alpine vistas.',5950000,'Aspen','Colorado','USA',6,7,8800,'villa','for_sale',true,'["https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200","https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200"]','["Spa","Ski room","Wine cellar","Home office","Heated driveway"]'),
('Lumiere Townhouse','lumiere-townhouse','A meticulously restored townhouse blending Haussmann heritage with contemporary comfort, moments from the Seine.',2980000,'Saint-Germain','Paris','France',4,3,3200,'townhouse','for_sale',false,'["https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200"]','["Courtyard","Fireplace","Cellar","Roof terrace"]')
on conflict (slug) do nothing;

insert into public.testimonials (name, role, company, content, avatar_url, rating, sort_order) values
('Amara Okafor','Private Investor','Okafor Holdings','Prime Estate turned a daunting cross-border purchase into something effortless. Every detail — legal, financial, logistical — was handled with quiet excellence.','https://i.pravatar.cc/160?img=47',5,1),
('Daniel Reyes','Managing Partner','Reyes Capital','The advisory team understood exactly what I wanted before I could articulate it. We closed on my dream villa two weeks ahead of schedule.','https://i.pravatar.cc/160?img=12',5,2),
('Sofia Lindqvist','Architect','Studio Lindqvist','As someone obsessed with design, I was floored by the curation. These are not just listings — they are works of art with addresses.','https://i.pravatar.cc/160?img=32',5,3)
on conflict do nothing;

insert into public.faqs (question, answer, sort_order) values
('Do you work with international buyers?','Absolutely. A dedicated advisor guides you through financing, legal due diligence, and residency considerations in every market we serve.',1),
('Can I schedule a private viewing?','Yes — every featured residence can be viewed privately, in person or via a live guided virtual tour. Use the contact form to request a slot.',2),
('What fees should I expect?','Our advisory fee is transparent and agreed upfront. There are no hidden charges; closing and registration costs vary by jurisdiction and are itemised in advance.',3),
('How are properties vetted?','Each residence passes a 40-point quality and provenance review before it enters the portfolio, covering title, structure, and design integrity.',4)
on conflict do nothing;

insert into public.pricing_plans (name, price, interval, description, features, highlighted, cta_label, sort_order) values
('Explorer',0,'month','For buyers just beginning the search.','["Curated weekly listings","Saved searches","Email alerts","Standard support"]',false,'Start Free',1),
('Signature',49,'month','For serious buyers who want an edge.','["Everything in Explorer","Off-market access","Priority viewings","Dedicated advisor","Market reports"]',true,'Go Signature',2),
('Private Office',249,'month','White-glove service for collectors.','["Everything in Signature","Bespoke acquisition","Legal & tax liaison","Portfolio management","24/7 concierge"]',false,'Contact Us',3)
on conflict do nothing;
