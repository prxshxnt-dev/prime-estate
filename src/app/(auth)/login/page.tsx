'use client';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';
import { loginSchema, type LoginInput } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input, Label, FieldError } from '@/components/ui/input';
import { GoogleButton } from '@/components/auth/google-button';
function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get('redirect') ?? '/dashboard';
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });
  async function onSubmit(values: LoginInput) {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword(values);
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success('Welcome back'); router.push(redirect); router.refresh();
  }
  return (
    <>
      <h1 className="font-display text-3xl font-semibold">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">Sign in to continue to your account.</p>
      <div className="mt-8"><GoogleButton /></div>
      <div className="my-6 flex items-center gap-4 text-xs text-muted"><div className="h-px flex-1 bg-border" /> OR <div className="h-px flex-1 bg-border" /></div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div><Label htmlFor="email">Email</Label><Input id="email" type="email" autoComplete="email" {...register('email')} /><FieldError message={errors.email?.message} /></div>
        <div>
          <div className="flex items-center justify-between"><Label htmlFor="password">Password</Label><Link href="/forgot-password" className="text-xs text-accent hover:underline">Forgot?</Link></div>
          <Input id="password" type="password" autoComplete="current-password" {...register('password')} /><FieldError message={errors.password?.message} />
        </div>
        <Button type="submit" variant="accent" className="w-full" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">No account? <Link href="/signup" className="font-medium text-accent hover:underline">Create one</Link></p>
    </>
  );
}
export default function LoginPage() { return <Suspense><LoginForm /></Suspense>; }
