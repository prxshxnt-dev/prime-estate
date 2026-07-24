'use server';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { requireAdmin, logAudit } from '@/lib/auth';
import { propertySchema } from '@/lib/validations';

// ---------- Properties ----------
export async function upsertProperty(formData: FormData) {
  await requireAdmin();
  const supabase = await createClient();
  const raw = {
    title: String(formData.get('title') ?? ''), slug: String(formData.get('slug') ?? ''),
    description: String(formData.get('description') ?? ''), price: formData.get('price'),
    currency: String(formData.get('currency') ?? 'USD'), location: String(formData.get('location') ?? ''),
    city: String(formData.get('city') ?? ''), country: String(formData.get('country') ?? ''),
    bedrooms: formData.get('bedrooms'), bathrooms: formData.get('bathrooms'), area_sqft: formData.get('area_sqft'),
    type: String(formData.get('type') ?? 'apartment'), status: String(formData.get('status') ?? 'for_sale'),
    featured: formData.get('featured') === 'on', published: formData.get('published') === 'on',
    images: String(formData.get('images') ?? '').split('\n').map((s) => s.trim()).filter(Boolean),
    amenities: String(formData.get('amenities') ?? '').split(',').map((s) => s.trim()).filter(Boolean),
  };
  const parsed = propertySchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Invalid input' };
  const id = formData.get('id') ? String(formData.get('id')) : null;
  if (id) {
    const { error } = await supabase.from('properties').update(parsed.data).eq('id', id);
    if (error) return { error: error.message };
    await logAudit('update', 'property', id, { title: parsed.data.title });
  } else {
    const { error } = await supabase.from('properties').insert(parsed.data);
    if (error) return { error: error.message };
    await logAudit('create', 'property', undefined, { title: parsed.data.title });
  }
  revalidatePath('/admin/properties'); revalidatePath('/');
  return { ok: true };
}
export async function deleteProperty(id: string) {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from('properties').delete().eq('id', id);
  if (error) return { error: error.message };
  await logAudit('delete', 'property', id);
  revalidatePath('/admin/properties'); revalidatePath('/');
  return { ok: true };
}
// ---------- Inquiries ----------
export async function updateInquiryStatus(id: string, status: string) {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from('inquiries').update({ status }).eq('id', id);
  if (error) return { error: error.message };
  await logAudit('update', 'inquiry', id, { status });
  revalidatePath('/admin/forms');
  return { ok: true };
}
// ---------- Users ----------
export async function updateUserRole(id: string, role: string) {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from('profiles').update({ role }).eq('id', id);
  if (error) return { error: error.message };
  await logAudit('update', 'user_role', id, { role });
  revalidatePath('/admin/users');
  return { ok: true };
}
// ---------- Testimonials ----------
export async function upsertTestimonial(formData: FormData) {
  await requireAdmin();
  const supabase = await createClient();
  const payload = {
    name: String(formData.get('name') ?? ''), role: String(formData.get('role') ?? ''),
    company: String(formData.get('company') ?? ''), content: String(formData.get('content') ?? ''),
    avatar_url: String(formData.get('avatar_url') ?? '') || null, rating: Number(formData.get('rating') ?? 5),
    published: formData.get('published') === 'on', sort_order: Number(formData.get('sort_order') ?? 0),
  };
  const id = formData.get('id') ? String(formData.get('id')) : null;
  const { error } = id
    ? await supabase.from('testimonials').update(payload).eq('id', id)
    : await supabase.from('testimonials').insert(payload);
  if (error) return { error: error.message };
  await logAudit(id ? 'update' : 'create', 'testimonial', id ?? undefined);
  revalidatePath('/admin/testimonials'); revalidatePath('/');
  return { ok: true };
}
export async function deleteRow(table: string, id: string, path: string) {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) return { error: error.message };
  await logAudit('delete', table, id);
  revalidatePath(path); revalidatePath('/');
  return { ok: true };
}
// ---------- FAQs ----------
export async function upsertFaq(formData: FormData) {
  await requireAdmin();
  const supabase = await createClient();
  const payload = {
    question: String(formData.get('question') ?? ''), answer: String(formData.get('answer') ?? ''),
    category: String(formData.get('category') ?? 'general'), published: formData.get('published') === 'on',
    sort_order: Number(formData.get('sort_order') ?? 0),
  };
  const id = formData.get('id') ? String(formData.get('id')) : null;
  const { error } = id
    ? await supabase.from('faqs').update(payload).eq('id', id)
    : await supabase.from('faqs').insert(payload);
  if (error) return { error: error.message };
  await logAudit(id ? 'update' : 'create', 'faq', id ?? undefined);
  revalidatePath('/admin/faqs'); revalidatePath('/');
  return { ok: true };
}
// ---------- Settings ----------
export async function saveSettings(key: string, value: unknown) {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from('site_settings').upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  if (error) return { error: error.message };
  await logAudit('update', 'settings', key);
  revalidatePath('/', 'layout');
  return { ok: true };
}
// ---------- Blogs ----------
export async function upsertBlog(formData: FormData) {
  await requireAdmin();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const published = formData.get('published') === 'on';
  const payload = {
    title: String(formData.get('title') ?? ''), slug: String(formData.get('slug') ?? ''),
    excerpt: String(formData.get('excerpt') ?? ''), content: String(formData.get('content') ?? ''),
    cover_image: String(formData.get('cover_image') ?? '') || null,
    published, published_at: published ? new Date().toISOString() : null, author_id: user?.id ?? null,
  };
  const id = formData.get('id') ? String(formData.get('id')) : null;
  const { error } = id
    ? await supabase.from('blog_posts').update(payload).eq('id', id)
    : await supabase.from('blog_posts').insert(payload);
  if (error) return { error: error.message };
  await logAudit(id ? 'update' : 'create', 'blog_post', id ?? undefined, { title: payload.title });
  revalidatePath('/admin/blogs');
  return { ok: true };
}
// ---------- Categories ----------
export async function upsertCategory(formData: FormData) {
  await requireAdmin();
  const supabase = await createClient();
  const payload = { name: String(formData.get('name') ?? ''), slug: String(formData.get('slug') ?? ''), type: String(formData.get('type') ?? 'blog') };
  const { error } = await supabase.from('categories').insert(payload);
  if (error) return { error: error.message };
  await logAudit('create', 'category', undefined, payload);
  revalidatePath('/admin/categories');
  return { ok: true };
}
