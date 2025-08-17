
-- Enable uuid-ossp if needed (Supabase already has gen_random_uuid)
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric not null,
  stock integer not null default 0,
  species text not null default '',
  description text not null default '',
  image text not null default '',
  tags text[] not null default '{}'
);

create table if not exists orders (
  id text primary key,
  created_at timestamp with time zone default now(),
  items jsonb not null,
  total numeric not null,
  customer text not null default '',
  email text not null default '',
  phone text not null default '',
  address text not null default '',
  comment text not null default '',
  status text not null default 'new'
);

alter table products enable row level security;
alter table orders enable row level security;

-- Allow read for everyone
create policy if not exists "read products" on products for select using (true);
create policy if not exists "read orders" on orders for select using (true);

-- DEMO write access (you can tighten this later)
create policy if not exists "write products (demo)" on products
  for all using (true) with check (true);

create policy if not exists "write orders (demo)" on orders
  for insert with check (true);
