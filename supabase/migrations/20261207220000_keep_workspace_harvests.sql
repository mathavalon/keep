-- Persist Keep Harvest radar packs per workspace (per authenticated user).

create table public.keep_workspace_harvests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  workspace_name text not null,
  domain text not null,
  pack jsonb not null,
  articles_indexed integer not null default 0,
  stack text not null default 'auto',
  created_at timestamptz not null default now()
);

create index keep_workspace_harvests_user_workspace_idx
  on public.keep_workspace_harvests (user_id, workspace_name, created_at desc);

create index keep_workspace_harvests_domain_idx
  on public.keep_workspace_harvests (domain);

alter table public.keep_workspace_harvests enable row level security;

create policy keep_workspace_harvests_select_own
  on public.keep_workspace_harvests
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy keep_workspace_harvests_insert_own
  on public.keep_workspace_harvests
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy keep_workspace_harvests_delete_own
  on public.keep_workspace_harvests
  for delete
  to authenticated
  using (auth.uid() = user_id);

revoke all on public.keep_workspace_harvests from public;
grant select, insert, delete on public.keep_workspace_harvests to authenticated;
