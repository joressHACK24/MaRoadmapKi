-- Exécuter ce script dans Supabase SQL Editor (ou via CLI) une fois le projet créé.

create table if not exists public.task_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  task_id text not null,
  status text not null check (status in ('pending', 'in_progress', 'done', 'skipped')),
  updated_at timestamptz not null default now(),
  primary key (user_id, task_id)
);

alter table public.task_progress enable row level security;

create policy "Users read own progress"
  on public.task_progress for select
  using (auth.uid() = user_id);

create policy "Users insert own progress"
  on public.task_progress for insert
  with check (auth.uid() = user_id);

create policy "Users update own progress"
  on public.task_progress for update
  using (auth.uid() = user_id);

create policy "Users delete own progress"
  on public.task_progress for delete
  using (auth.uid() = user_id);

create index if not exists task_progress_user_updated_idx
  on public.task_progress (user_id, updated_at desc);
