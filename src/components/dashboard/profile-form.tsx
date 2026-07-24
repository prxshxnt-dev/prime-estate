'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';
import { profileSchema } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input, Label, FieldError } from '@/components/ui/input';
type Values = z.infer<typeof profileSchema>;
export function ProfileForm({ defaults }: { defaults: Values }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(profileSchema), defaultValues: defaults });
  async function onSubmit(values: Values) {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { error } = await supabase.from('profiles').update({ full_name: values.full_name, avatar_url: values.avatar_url || null }).eq('id', user.id);
    if (error) return toast.error(error.message);
    toast.success('Profile updated');
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-border bg-card p-6">
      <div><Label htmlFor="full_name">Full name</Label><Input id="full_name" {...register('full_name')} /><FieldError message={errors.full_name?.message} /></div>
      <div><Label htmlFor="avatar_url">Avatar URL</Label><Input id="avatar_url" placeholder="https://…" {...register('avatar_url')} /><FieldError message={errors.avatar_url?.message} /></div>
      <Button type="submit" variant="accent" disabled={isSubmitting}>Save changes</Button>
    </form>
  );
}
