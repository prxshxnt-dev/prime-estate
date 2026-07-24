'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';
import { resetSchema } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input, Label, FieldError } from '@/components/ui/input';
type ResetInput = z.infer<typeof resetSchema>;
export default function ResetPasswordPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ResetInput>({ resolver: zodResolver(resetSchema) });
  async function onSubmit(values: ResetInput) {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password: values.password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success('Password updated'); router.push('/dashboard');
  }
  return (
    <>
      <h1 className="font-display text-3xl font-semibold">Set a new password</h1>
      <p className="mt-2 text-sm text-muted">Choose a strong password you have not used before.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <div><Label htmlFor="password">New password</Label><Input id="password" type="password" {...register('password')} /><FieldError message={errors.password?.message} /></div>
        <div><Label htmlFor="confirm">Confirm password</Label><Input id="confirm" type="password" {...register('confirm')} /><FieldError message={errors.confirm?.message} /></div>
        <Button type="submit" variant="accent" className="w-full" disabled={loading}>{loading ? 'Updating…' : 'Update password'}</Button>
      </form>
    </>
  );
}
