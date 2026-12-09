-- Wearly's cart. Run this once in Supabase: SQL Editor → New query →
-- paste all of it → Run. (Running it a second time fails with "already
-- exists": that's fine, it means it's already set up.)
--
-- One row per product and size in someone's cart. The product's name,
-- price and photos stay in lib/products.ts: the cart only says which
-- product, which size and how many. Prices are always looked up from the
-- product list, never stored here, so nobody can change one.

create table public.cart_items (
  -- Whose cart. Deleting an account deletes its cart too.
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  -- The product's slug from lib/products.ts, like "ctrl-z-hoodie".
  product_slug text not null check (char_length(product_slug) <= 100),
  -- "S" to "XXL", or "One size" for caps.
  size text not null check (char_length(size) <= 20),
  quantity integer not null default 1 check (quantity between 1 and 10),
  -- When it was first added, so the cart lists items in that order.
  created_at timestamptz not null default now(),
  -- The same product in the same size is one row with a bigger quantity.
  primary key (user_id, product_slug, size)
);

-- Row Level Security: the app's key is public, so the database itself
-- decides who may touch which rows. With it on, nothing is allowed until a
-- rule below allows it.
alter table public.cart_items enable row level security;

-- Each rule: signed-in shoppers ("authenticated") may only see, add,
-- change or remove rows where user_id is their own account's id.
create policy "Shoppers see their own cart"
  on public.cart_items for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Shoppers add to their own cart"
  on public.cart_items for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Shoppers change their own cart"
  on public.cart_items for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Shoppers remove from their own cart"
  on public.cart_items for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Who can reach the table at all: signed-in shoppers yes (the rules above
-- still apply), signed-out visitors ("anon") no.
grant select, insert, update, delete on public.cart_items to authenticated;
revoke all on public.cart_items from anon;
