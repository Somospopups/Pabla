-- ============================================================
-- Migración: tarjetas "Más detalle" (details + fotos) y Blog
-- Correr UNA VEZ en el editor SQL de Supabase.
-- ============================================================

alter table public.treatments add column if not exists details text not null default '';

create table if not exists public.treatment_assets (
  id            uuid primary key default gen_random_uuid(),
  treatment_id  uuid not null references public.treatments (id) on delete cascade,
  name          text not null,
  mime          text not null default 'image/jpeg',
  size_bytes    integer not null default 0,
  data          text not null,
  created_at    timestamptz not null default now()
);
alter table public.treatment_assets enable row level security;
drop policy if exists "treatment_assets_public_read" on public.treatment_assets;
create policy "treatment_assets_public_read" on public.treatment_assets
  for select to anon using (true);
drop policy if exists "treatment_assets_auth_all" on public.treatment_assets;
create policy "treatment_assets_auth_all" on public.treatment_assets
  for all to authenticated using (true) with check (true);
create index if not exists treatment_assets_treatment_idx on public.treatment_assets (treatment_id, created_at);

notify pgrst, 'reload schema';

create table if not exists public.blog_posts (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title       text not null,
  tag         text not null default 'Odontología',
  excerpt     text not null default '',
  body        text not null default '',
  cover       text,
  read_min    int  not null default 5,
  published   boolean not null default true,
  sort        int  not null default 100,
  created_at  timestamptz not null default now()
);
alter table public.blog_posts enable row level security;

drop policy if exists "blog_posts_public_read" on public.blog_posts;
create policy "blog_posts_public_read" on public.blog_posts
  for select to anon using (published = true);

drop policy if exists "blog_posts_auth_all" on public.blog_posts;
create policy "blog_posts_auth_all" on public.blog_posts
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.blog_assets (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.blog_posts (id) on delete cascade,
  name        text not null,
  mime        text not null default 'image/jpeg',
  size_bytes  integer not null default 0,
  data        text not null,
  created_at  timestamptz not null default now()
);
alter table public.blog_assets enable row level security;

drop policy if exists "blog_assets_public_read" on public.blog_assets;
create policy "blog_assets_public_read" on public.blog_assets
  for select to anon using (true);

drop policy if exists "blog_assets_auth_all" on public.blog_assets;
create policy "blog_assets_auth_all" on public.blog_assets
  for all to authenticated using (true) with check (true);

create index if not exists blog_assets_post_idx on public.blog_assets (post_id, created_at);

notify pgrst, 'reload schema';
