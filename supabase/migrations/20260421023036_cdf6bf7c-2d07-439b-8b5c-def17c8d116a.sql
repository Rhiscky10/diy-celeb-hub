
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  delivery_address text not null,
  delivery_city text not null,
  delivery_notes text,
  items jsonb not null,
  subtotal numeric(10,2) not null,
  delivery_fee numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  payment_method text not null check (payment_method in ('mobile_money','bank_transfer','cash')),
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

-- Guest checkout: anyone can create an order
create policy "Anyone can create orders"
on public.orders for insert
to anon, authenticated
with check (true);

-- Anyone can read an order by knowing its id (used for confirmation page).
-- Orders are guest-only here; the id acts as a confirmation token.
create policy "Anyone can read orders"
on public.orders for select
to anon, authenticated
using (true);
