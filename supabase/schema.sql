-- Enable RLS
create table user_data (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  favorites text[] default '{}',
  deleted text[] default '{}',
  edited jsonb default '{}',
  added_words jsonb default '[]',
  updated_at timestamptz default now()
);

alter table user_data enable row level security;

create policy "Users can only access their own data"
  on user_data for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
