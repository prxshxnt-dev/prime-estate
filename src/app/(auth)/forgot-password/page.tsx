'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';
import { forgotSchema, type ForgotInput } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input, Label, FieldError } from '@/components/ui/input';
export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ForgotInput>({ resolver: zodResolver(forgotSchema) });
  async function onSubmit(values: ForgotInput) {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(values.email, { redirectTo: `${location.origin}/reset-password` });
    setLoading(false);
    if (error) return toast.error(error.message);
    setSent(true);
  }
  return (
    <>
      <h1 className="font-display text-3xl font-semibold">Reset password</h1>
      <p className="mt-2 text-sm text-muted">{sent ? 'If that email exists, a reset link is on its way.' : 'Enter your email and we will send you a reset link.'}</p>
      {!sent && (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <div><Label htmlFor="email">Email</Label><Input id="email" type="email" {...register('email')} /><FieldError message={errors.email?.message} /></div>
          <Button type="submit" variant="accent" className="w-full" disabled={loading}>{loading ? 'Sending…' : 'Send reset link'}</Button>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-muted"><Link href="/login" className="font-medium text-accent hover:underline">Back to sign in</Link></p>
    </>
  );
}
