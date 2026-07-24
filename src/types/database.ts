// Minimal hand-written DB types. Regenerate the full version with:
//   npx supabase gen types typescript --project-id <ref> > src/types/database.ts
export type Role = 'user' | 'editor' | 'admin' | 'super_admin';

export interface Profile {
  id: string; email: string; full_name: string | null; avatar_url: string | null;
  role: Role; created_at: string; updated_at: string;
}
export interface Property {
  id: string; title: string; slug: string; description: string | null; price: number; currency: string;
  location: string | null; city: string | null; country: string | null;
  bedrooms: number; bathrooms: number; area_sqft: number; type: string; status: string;
  featured: boolean; published: boolean; images: string[]; amenities: string[];
  lat: number | null; lng: number | null; created_by: string | null; created_at: string; updated_at: string;
}
export interface Testimonial {
  id: string; name: string; role: string | null; company: string | null; content: string;
  avatar_url: string | null; rating: number; published: boolean; sort_order: number; created_at: string;
}
export interface Faq {
  id: string; question: string; answer: string; category: string; published: boolean; sort_order: number; created_at: string;
}
export interface PricingPlan {
  id: string; name: string; price: number; interval: string; description: string | null;
  features: string[]; highlighted: boolean; cta_label: string; sort_order: number; published: boolean; created_at: string;
}
export interface Inquiry {
  id: string; name: string; email: string; phone: string | null; message: string;
  property_id: string | null; status: string; created_at: string;
}
export interface MediaItem {
  id: string; name: string; url: string; type: string | null; size: number | null;
  bucket: string | null; path: string | null; uploaded_by: string | null; created_at: string;
}
export interface AuditLog {
  id: string; actor_id: string | null; actor_email: string | null; action: string;
  entity: string | null; entity_id: string | null; metadata: Record<string, unknown>; created_at: string;
}
export interface NotificationRow {
  id: string; user_id: string | null; title: string; body: string | null; type: string; read: boolean; created_at: string;
}
export type Appearance = {
  siteName: string; tagline: string; logoUrl: string; faviconUrl: string;
  theme: { brand: string; accent: string; radius: string };
  fonts: { display: string; sans: string };
  hero: { eyebrow: string; title: string; subtitle: string;
    primaryCta: { label: string; href: string }; secondaryCta: { label: string; href: string }; };
  social: Record<string, string>;
  loader: { enabled: boolean; style: string };
  cursor: { enabled: boolean };
  sectionOrder: string[];
};
export type Database = {
  public: {
    Tables: Record<string, { Row: Record<string, unknown>; Insert: Record<string, unknown>; Update: Record<string, unknown> }>;
    Views: Record<string, never>; Functions: Record<string, never>; Enums: { user_role: Role };
  };
};
