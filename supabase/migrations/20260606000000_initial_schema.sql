-- Supabase Migration: Initial Schema for Punya Invites

-- 1. Create tables
CREATE TABLE public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    display_id TEXT NOT NULL UNIQUE, -- e.g. PI-2026-ABC123
    template_slug TEXT NOT NULL,
    amount INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending_payment',
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT,
    razorpay_order_id TEXT,
    razorpay_payment_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE public.wedding_details (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    bride_name TEXT NOT NULL,
    groom_name TEXT NOT NULL,
    wedding_date DATE NOT NULL,
    venue TEXT NOT NULL,
    venue_city TEXT,
    google_maps_link TEXT,
    bride_parents_names TEXT,
    groom_parents_names TEXT,
    bride_photo_url TEXT,
    groom_photo_url TEXT,
    music_url TEXT,
    rsvp_phone TEXT,
    rsvp_whatsapp TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(order_id)
);

CREATE TABLE public.wedding_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wedding_details_id UUID NOT NULL REFERENCES public.wedding_details(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    event_date DATE NOT NULL,
    event_time TEXT NOT NULL,
    venue TEXT NOT NULL,
    description TEXT,
    dresscode TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Row Level Security (RLS)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_events ENABLE ROW LEVEL SECURITY;

-- Policies for Admins (Assuming authenticated users with an 'admin' role or specific email)
-- For a basic setup, you might want a secure API route bypassing RLS with service_role key,
-- or create a specific admin policy. Here we allow read/write for authenticated users
-- for demonstration. In production, restrict this to specific admin emails.

CREATE POLICY "Allow select for authenticated users" ON public.orders FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow update for authenticated users" ON public.orders FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow insert for anon" ON public.orders FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow insert for authenticated users" ON public.orders FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow select for authenticated users" ON public.wedding_details FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow insert for anon" ON public.wedding_details FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow update for anon" ON public.wedding_details FOR UPDATE TO anon USING (true);

CREATE POLICY "Allow select for authenticated users" ON public.wedding_events FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow insert for anon" ON public.wedding_events FOR INSERT TO anon WITH CHECK (true);

-- 3. Storage Bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true) ON CONFLICT (id) DO NOTHING;

-- Storage Policies
CREATE POLICY "Media images are publicly accessible." ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "Anyone can upload media." ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'media');
