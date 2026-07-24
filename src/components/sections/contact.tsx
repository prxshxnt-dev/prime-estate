'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { contactSchema, type ContactInput } from '@/lib/validations';
import { Reveal } from '@/components/motion/reveal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input, Textarea, Label, FieldError } from '@/components/ui/input';
export function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });
  async function onSubmit(values: ContactInput) {
    const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
    if (res.ok) { toast.success('Thank you — an advisor will be in touch shortly.'); reset(); }
    else toast.error('Something went wrong. Please try again.');
  }
  return (
    <section id="contact" className="border-t border-border bg-card/30 py-24 md:py-32">
      <div className="container grid gap-12 lg:grid-cols-2">
        <Reveal>
          <Badge>Get in touch</Badge>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Ready to find your <span className="text-gradient">dream residence?</span></h2>
          <p className="mt-4 max-w-md text-muted">Tell us what you are looking for. A dedicated advisor will craft a private shortlist tailored to you.</p>
          <div className="mt-8 space-y-4 text-sm">
            <a href="mailto:hello@primeestate.com" className="flex items-center gap-3 hover:text-accent"><span className="grid h-10 w-10 place-items-center rounded-full bg-accent/10 text-accent"><Mail className="h-4 w-4" /></span>hello@primeestate.com</a>
            <a href="tel:+10000000000" className="flex items-center gap-3 hover:text-accent"><span className="grid h-10 w-10 place-items-center rounded-full bg-accent/10 text-accent"><Phone className="h-4 w-4" /></span>+1 (000) 000-0000</a>
            <p className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-accent/10 text-accent"><MapPin className="h-4 w-4" /></span>Global · Dubai · London · Los Angeles</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit(onSubmit)} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="name">Name</Label><Input id="name" placeholder="Jane Doe" {...register('name')} /><FieldError message={errors.name?.message} /></div>
              <div><Label htmlFor="phone">Phone (optional)</Label><Input id="phone" placeholder="+1 555 000 0000" {...register('phone')} /></div>
            </div>
            <div className="mt-4"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="jane@email.com" {...register('email')} /><FieldError message={errors.email?.message} /></div>
            <div className="mt-4"><Label htmlFor="message">What are you looking for?</Label><Textarea id="message" placeholder="A 4-bed villa near the coast, budget around $3M…" {...register('message')} /><FieldError message={errors.message?.message} /></div>
            <Button type="submit" variant="accent" className="mt-6 w-full" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : <>Send inquiry <Send className="h-4 w-4" /></>}</Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
