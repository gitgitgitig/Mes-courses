-- À exécuter une seule fois dans Supabase : SQL Editor > New query > Run.
-- Ajoute une table à côté de celles de « Mes finances », sans rien modifier d'existant.
create table if not exists public.courses (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data       jsonb not null,
  rev        integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.courses enable row level security;

revoke all on public.courses from anon;
grant select, insert, update on public.courses to authenticated;

drop policy if exists "courses lecture" on public.courses;
drop policy if exists "courses ajout" on public.courses;
drop policy if exists "courses modification" on public.courses;
create policy "courses lecture" on public.courses for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "courses ajout" on public.courses for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "courses modification" on public.courses for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
