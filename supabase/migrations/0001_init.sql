-- ============================================================================
-- PRIME ESTATE — Supabase schema, RLS policies, storage, seed
-- Run this in the Supabase SQL editor (Dashboard > SQL > New query).
-- Order matters; run the whole file once.
-- ============================================================================
create extension if not exists "pgcrypto";

do $$ begin
  create type user_role as enum ('user', 'editor', 'admin', 'super_admin');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null, full_name text, avatar_url text,
  role user_role not null default 'user',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','super_admin'));
$$;

create or replace function public.is_super_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin');
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url, role)
  values (
    new.id, new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.raw_user_meta_data->>'avatar_url',
    case when new.email = 'meinkxun@gmail.com' then 'super_admin'::user_role else 'user'::user_role end
  )
  on conflict (id) do update set email = excluded.email;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  title text not null, slug text unique not null, description text,
  price numeric(14,2) not null default 0, currency text not null default 'USD',
  location text, city text, country text,
  bedrooms int default 0, bathrooms int default 0, area_sqft int default 0,
  type text default 'apartment', status text default 'for_sale',
  featured boolean not null default false, published boolean not null default true,
  images jsonb not null default '[]'::jsonb, amenities jsonb not null default '[]'::jsonb,
  lat numeric, lng numeric,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists properties_featured_idx on public.properties(featured) where published;
create index if not exists properties_status_idx on public.properties(status);
drop trigger if exists touch_properties on public.properties;
create trigger touch_properties before update on public.properties for each row execute function public.touch_updated_at();

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null, role text, company text, content text not null, avatar_url text,
  rating int default 5, published boolean default true, sort_order int default 0, created_at timestamptz default now()
);
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null, answer text not null, category text default 'general',
  published boolean default true, sort_order int default 0, created_at timestamptz default now()
);
create table if not exists public.pricing_plans (
  id uuid primary key default gen_random_uuid(),
  name text not null, price numeric(10,2) not null default 0, interval text default 'month',
  description text, features jsonb not null default '[]'::jsonb, highlighted boolean default false,
  cta_label text default 'Get Started', sort_order int default 0, published boolean default true, created_at timestamptz default now()
);
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null, slug text unique not null, type text default 'blog', created_at timestamptz default now()
);
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null, slug text unique not null, excerpt text, content text, cover_image text,
  category_id uuid references public.categories(id) on delete set null,
  author_id uuid references public.profiles(id) on delete set null,
  tags jsonb default '[]'::jsonb, published boolean default false, published_at timestamptz,
  created_at timestamptz default now(), updated_at timestamptz default now()
);
drop trigger if exists touch_blog on public.blog_posts;
create trigger touch_blog before update on public.blog_posts for each row execute function public.touch_updated_at();

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, phone text, message text not null,
  property_id uuid references public.properties(id) on delete set null,
  status text default 'new', created_at timestamptz default now()
);
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(), email text unique not null, created_at timestamptz default now()
);
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  name text not null, url text not null, type text, size bigint, bucket text, path text,
  uploaded_by uuid references public.profiles(id) on delete set null, created_at timestamptz default now()
);
create table if not exists public.site_settings (
  key text primary key, value jsonb not null default '{}'::jsonb, updated_at timestamptz default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  title text not null, body text, type text default 'info', read boolean default false, created_at timestamptz default now()
);
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null, actor_email text,
  action text not null, entity text, entity_id text, metadata jsonb default '{}'::jsonb, created_at timestamptz default now()
);

-- ============================== RLS ==============================
alter table public.profiles enable row level security;
alter table public.properties enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;
alter table public.pricing_plans enable row level security;
alter table public.categories enable row level security;
alter table public.blog_posts enable row level security;
alter table public.inquiries enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.media enable row level security;
alter table public.site_settings enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

drop policy if exists "profiles read own or admin" on public.profiles;
create policy "profiles read own or admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "profiles admin manage" on public.profiles;
create policy "profiles admin manage" on public.profiles for all using (public.is_admin()) with check (public.is_admin());

do $$
declare t text;
begin
  foreach t in array array['properties','testimonials','faqs','pricing_plans','categories','blog_posts'] loop
    execute format('drop policy if exists "%1$s public read" on public.%1$s;', t);
    execute format($f$create policy "%1$s public read" on public.%1$s
        for select using (coalesce((to_jsonb(%1$s.*) ->> 'published')::boolean, true) = true or public.is_admin());$f$, t);
    execute format('drop policy if exists "%1$s admin write" on public.%1$s;', t);
    execute format($f$create policy "%1$s admin write" on public.%1$s
        for all using (public.is_admin()) with check (public.is_admin());$f$, t);
  end loop;
end $$;

drop policy if exists "inquiries insert anon" on public.inquiries;
create policy "inquiries insert anon" on public.inquiries for insert with check (true);
drop policy if exists "inquiries admin read" on public.inquiries;
create policy "inquiries admin read" on public.inquiries for select using (public.is_admin());
drop policy if exists "inquiries admin manage" on public.inquiries;
create policy "inquiries admin manage" on public.inquiries for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "newsletter insert anon" on public.newsletter_subscribers;
create policy "newsletter insert anon" on public.newsletter_subscribers for insert with check (true);
drop policy if exists "newsletter admin read" on public.newsletter_subscribers;
create policy "newsletter admin read" on public.newsletter_subscribers for select using (public.is_admin());

drop policy if exists "media admin all" on public.media;
create policy "media admin all" on public.media for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "settings public read" on public.site_settings;
create policy "settings public read" on public.site_settings for select using (true);
drop policy if exists "settings admin write" on public.site_settings;
create policy "settings admin write" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "notif owner read" on public.notifications;
create policy "notif owner read" on public.notifications for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists "notif owner update" on public.notifications;
create policy "notif owner update" on public.notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "notif admin write" on public.notifications;
create policy "notif admin write" on public.notifications for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "audit admin read" on public.audit_logs;
create policy "audit admin read" on public.audit_logs for select using (public.is_admin());

-- ============================== REALTIME ==============================
do $$ begin
  alter publication supabase_realtime add table public.properties;
  alter publication supabase_realtime add table public.inquiries;
  alter publication supabase_realtime add table public.notifications;
exception when duplicate_object then null; end $$;

-- ============================== STORAGE ==============================
insert into storage.buckets (id, name, public) values
  ('media','media', true), ('avatars','avatars', true), ('documents','documents', false)
on conflict (id) do nothing;

drop policy if exists "public read media" on storage.objects;
create policy "public read media" on storage.objects for select using (bucket_id in ('media','avatars'));
drop policy if exists "auth upload" on storage.objects;
create policy "auth upload" on storage.objects for insert to authenticated with check (bucket_id in ('media','avatars','documents'));
drop policy if exists "owner modify" on storage.objects;
create policy "owner modify" on storage.objects for update to authenticated using (owner = auth.uid() or public.is_admin());
drop policy if exists "owner delete" on storage.objects;
create policy "owner delete" on storage.objects for delete to authenticated using (owner = auth.uid() or public.is_admin());
drop policy if exists "private docs read" on storage.objects;
create policy "private docs read" on storage.objects for select to authenticated
  using (bucket_id = 'documents' and (owner = auth.uid() or public.is_admin()));
