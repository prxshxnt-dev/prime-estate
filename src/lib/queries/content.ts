import { createClient } from '@/lib/supabase/server';
import type { Property, Testimonial, Faq, PricingPlan } from '@/types/database';

export async function getFeaturedProperties(limit = 6): Promise<Property[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('properties').select('*')
      .eq('published', true).eq('featured', true).order('created_at', { ascending: false }).limit(limit);
    return (data as Property[]) ?? [];
  } catch { return []; }
}
export async function getAllProperties(): Promise<Property[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('properties').select('*').eq('published', true).order('created_at', { ascending: false });
    return (data as Property[]) ?? [];
  } catch { return []; }
}
export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('properties').select('*').eq('slug', slug).single();
    return (data as Property) ?? null;
  } catch { return null; }
}
export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('testimonials').select('*').eq('published', true).order('sort_order');
    return (data as Testimonial[]) ?? [];
  } catch { return []; }
}
export async function getFaqs(): Promise<Faq[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('faqs').select('*').eq('published', true).order('sort_order');
    return (data as Faq[]) ?? [];
  } catch { return []; }
}
export async function getPricing(): Promise<PricingPlan[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('pricing_plans').select('*').eq('published', true).order('sort_order');
    return (data as PricingPlan[]) ?? [];
  } catch { return []; }
}
