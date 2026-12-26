-- RSVP number and song for each invitation. Safe to run more than once.
ALTER TABLE public.wedding_details
  ADD COLUMN IF NOT EXISTS rsvp_phone TEXT,
  ADD COLUMN IF NOT EXISTS rsvp_whatsapp TEXT,
  ADD COLUMN IF NOT EXISTS music_url TEXT;
