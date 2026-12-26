-- Before this, both tables were open to anyone holding the site's public key.
-- Customers may now read their own rows. All writes go through the server.

alter table public.orders enable row level security;
alter table public.wedding_details enable row level security;

revoke all on public.orders, public.wedding_details from anon;
revoke insert, update, delete, truncate, references, trigger on public.orders, public.wedding_details from authenticated;

create policy "Customers read their own orders"
  on public.orders for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Customers read their own wedding details"
  on public.wedding_details for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = wedding_details.order_id and o.user_id = (select auth.uid())
  ));

-- A new order must never start out looking paid.
alter table public.orders alter column order_status set default 'pending_payment';
alter table public.orders alter column payment_status set default 'pending';

create index if not exists orders_user_id_idx on public.orders (user_id);
create unique index if not exists wedding_details_url_slug_key on public.wedding_details (url_slug);

-- Couple photos and songs. Files are public by link, because guests are not signed in.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760,
  array['image/jpeg','image/png','image/webp','audio/mpeg','audio/mp4','audio/x-m4a','audio/aac','audio/ogg','audio/wav'])
on conflict (id) do update
  set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Uploads only into the folder of an order the customer owns and has paid for.
create policy "Customers upload to their own paid order"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'media'
    and exists (
      select 1 from public.orders o
      where o.id = (storage.foldername(name))[1]
        and o.user_id = (select auth.uid())
        and o.payment_status = 'paid'
    )
  );
