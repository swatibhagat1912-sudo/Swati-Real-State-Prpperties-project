-- SWATI PROPERTIES - Supabase PostgreSQL Schema & Row-Level Security
-- Run this script in your Supabase Dashboard -> SQL Editor

-- 1. Property Visit Booking Appointments
CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id TEXT NOT NULL,
  property_title TEXT NOT NULL,
  property_address TEXT NOT NULL,
  agent_name TEXT,
  visitor_name TEXT NOT NULL CHECK (char_length(trim(visitor_name)) >= 2),
  visitor_email TEXT NOT NULL CHECK (visitor_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  visitor_phone TEXT NOT NULL CHECK (char_length(regexp_replace(visitor_phone, '\D', '', 'g')) >= 7),
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  notes TEXT,
  preferred_language TEXT NOT NULL DEFAULT 'en',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. General & Agent Contact Inquiries
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  email TEXT NOT NULL CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone TEXT NOT NULL CHECK (char_length(regexp_replace(phone, '\D', '', 'g')) >= 7),
  preferred_language TEXT NOT NULL DEFAULT 'English',
  interested_in TEXT NOT NULL,
  preferred_location TEXT,
  budget TEXT,
  message TEXT NOT NULL CHECK (char_length(trim(message)) >= 2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Seller Property Listing Submissions
CREATE TABLE IF NOT EXISTS public.seller_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_address TEXT NOT NULL,
  asking_price TEXT,
  property_type TEXT NOT NULL,
  seller_name TEXT NOT NULL,
  seller_email TEXT NOT NULL CHECK (seller_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  seller_phone TEXT NOT NULL,
  notes TEXT,
  photo_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row-Level Security (RLS) on all tables
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seller_listings ENABLE ROW LEVEL SECURITY;

-- Allow public visitors to INSERT new bookings, inquiries, and seller requests
-- Restrict SELECT/UPDATE/DELETE to authenticated admins / Supabase Dashboard (prevents PII leaks)
DROP POLICY IF EXISTS "Allow public insert appointments" ON public.appointments;
CREATE POLICY "Allow public insert appointments"
  ON public.appointments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public insert inquiries" ON public.inquiries;
CREATE POLICY "Allow public insert inquiries"
  ON public.inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public insert seller_listings" ON public.seller_listings;
CREATE POLICY "Allow public insert seller_listings"
  ON public.seller_listings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
