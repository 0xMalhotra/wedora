-- Self-service: details and photos are saved with the order, before payment.
alter table public.orders add column if not exists customer_phone text;
alter table public.wedding_details add column if not exists gallery_urls jsonb not null default '[]'::jsonb;

-- Uploads now happen just before paying, so an unpaid order may receive them
-- too. Names are fixed by the site, which keeps the folder from being used as
-- free storage. A paid order can always add files, for later corrections.
drop policy if exists "Customers upload to their own paid order" on storage.objects;
create policy "Customers upload to their own order"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'media'
    and storage.filename(name) ~ '^(bride|groom|song|photo[0-9])-[0-9]{10,16}\.(jpg|mp3|m4a|aac|ogg|wav)$'
    and exists (
      select 1 from public.orders o
      where o.id = (storage.foldername(name))[1]
        and o.user_id = (select auth.uid())
    )
  );
