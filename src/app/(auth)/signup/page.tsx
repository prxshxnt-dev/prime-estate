'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { MailCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { signupSchema, type SignupInput } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input, Label, FieldError } from '@/components/ui/input';
import { GoogleButton } from '@/components/auth/google-button';
export default function SignupPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<SignupInput>({ resolver: zodResolver(signupSchema) });
  async function onSubmit(values: SignupInput) {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: values.email, password: values.password,
      options: { data: { full_name: values.fullName }, emailRedirectTo: `${location.origin}/auth/callback` },
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    setSent(true);
  }
  if (sent) {
    return (
      <div className="text-center">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-accent/10 text-accent"><MailCheck className="h-7 w-7" /></div>
        <h1 className="font-display text-2xl font-semibold">Check your inbox</h1>
        <p className="mt-2 text-sm text-muted">We sent a verification link to confirm your email. Click it to activate your account.</p>
        <Link href="/login"><Button variant="outline" className="mt-6 w-full">Back to sign in</Button></Link>
      </div>
    );
  }
  return (
    <>
      <h1 className="font-display text-3xl font-semibold">Create your account</h1>
      <p className="mt-2 text-sm text-muted">Join the portfolio in under a minute.</p>
      <div className="mt-8"><GoogleButton label="Sign up with Google" /></div>
      <div className="my-6 flex items-center gap-4 text-xs text-muted"><div className="h-px flex-1 bg-border" /> OR <div className="h-px flex-1 bg-border" /></div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div><Label htmlFor="fullName">Full name</Label><Input id="fullName" {...register('fullName')} /><FieldError message={errors.fullName?.message} /></div>
        <div><Label htmlFor="email">Email</Label><Input id="email" type="email" autoComplete="email" {...register('email')} /><FieldError message={errors.email?.message} /></div>
        <div><Label htmlFor="password">Password</Label><Input id="password" type="password" autoComplete="new-password" {...register('password')} /><FieldError message={errors.password?.message} /></div>
        <div><Label htmlFor="confirm">Confirm password</Label><Input id="confirm" type="password" autoComplete="new-password" {...register('confirm')} /><FieldError message={errors.confirm?.message} /></div>
        <Button type="submit" variant="accent" className="w-full" disabled={loading}>{loading ? 'Creating…' : 'Create account'}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">Already a member? <Link href="/login" className="font-medium text-accent hover:underline">Sign in</Link></p>
    </>
  );
}
