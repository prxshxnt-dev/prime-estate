import { z } from 'zod';
export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'At least 8 characters'),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  fullName: z.string().min(2, 'Tell us your name'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'At least 8 characters'),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, { message: 'Passwords do not match', path: ['confirm'] });
export type SignupInput = z.infer<typeof signupSchema>;

export const forgotSchema = z.object({ email: z.string().email('Enter a valid email') });
export type ForgotInput = z.infer<typeof forgotSchema>;

export const resetSchema = z.object({ password: z.string().min(8), confirm: z.string() })
  .refine((d) => d.password === d.confirm, { message: 'Passwords do not match', path: ['confirm'] });

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Tell us a little more (10+ chars)'),
  propertyId: z.string().uuid().optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({ email: z.string().email('Enter a valid email') });

export const propertySchema = z.object({
  title: z.string().min(3), slug: z.string().min(3), description: z.string().optional(),
  price: z.coerce.number().nonnegative(), currency: z.string().default('USD'),
  location: z.string().optional(), city: z.string().optional(), country: z.string().optional(),
  bedrooms: z.coerce.number().int().nonnegative().default(0),
  bathrooms: z.coerce.number().int().nonnegative().default(0),
  area_sqft: z.coerce.number().int().nonnegative().default(0),
  type: z.enum(['apartment', 'villa', 'penthouse', 'townhouse', 'land']),
  status: z.enum(['for_sale', 'for_rent', 'sold']),
  featured: z.boolean().default(false), published: z.boolean().default(true),
  images: z.array(z.string().url()).default([]), amenities: z.array(z.string()).default([]),
});
export type PropertyInput = z.infer<typeof propertySchema>;

export const profileSchema = z.object({
  full_name: z.string().min(2),
  avatar_url: z.string().url().optional().or(z.literal('')),
});
