import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabasePublishableKey &&
    supabaseUrl.startsWith('https://') &&
    !supabaseUrl.includes('YOUR_PROJECT_ID')
);

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabasePublishableKey) {
    return null;
  }
  if (!client) {
    client = createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: false,
      },
    });
  }
  return client;
}

export interface AppointmentBookingPayload {
  property_id: string;
  property_title: string;
  property_address: string;
  agent_name: string;
  visitor_name: string;
  visitor_email: string;
  visitor_phone: string;
  preferred_date: string;
  preferred_time: string;
  notes?: string;
  preferred_language: string;
}

export interface ContactInquiryPayload {
  full_name: string;
  email: string;
  phone: string;
  preferred_language: string;
  interested_in: string;
  preferred_location?: string;
  budget?: string;
  message: string;
}

export interface SellerListingPayload {
  property_address: string;
  asking_price?: string;
  property_type: string;
  seller_name: string;
  seller_email: string;
  seller_phone: string;
  notes?: string;
  photo_count: number;
}

export interface SaveResult {
  ok: boolean;
  errorMessage?: string;
}

function formatSupabaseError(message: string): string {
  if (
    /relation .* does not exist/i.test(message) ||
    /could not find the table/i.test(message) ||
    /42P01/.test(message)
  ) {
    return 'Database tables are not initialized yet in Supabase. Please run supabase/schema.sql in your Supabase SQL Editor.';
  }
  return message;
}

export async function saveAppointmentBooking(
  payload: AppointmentBookingPayload
): Promise<SaveResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      ok: false,
      errorMessage: 'Supabase environment variables are not configured.',
    };
  }

  const { error } = await supabase.from('appointments').insert([
    {
      property_id: payload.property_id.trim(),
      property_title: payload.property_title.trim(),
      property_address: payload.property_address.trim(),
      agent_name: payload.agent_name.trim(),
      visitor_name: payload.visitor_name.trim(),
      visitor_email: payload.visitor_email.trim().toLowerCase(),
      visitor_phone: payload.visitor_phone.trim(),
      preferred_date: payload.preferred_date,
      preferred_time: payload.preferred_time,
      notes: payload.notes?.trim() || null,
      preferred_language: payload.preferred_language,
    },
  ]);

  if (error) {
    return { ok: false, errorMessage: formatSupabaseError(error.message) };
  }
  return { ok: true };
}

export async function saveContactInquiry(
  payload: ContactInquiryPayload
): Promise<SaveResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      ok: false,
      errorMessage: 'Supabase environment variables are not configured.',
    };
  }

  const { error } = await supabase.from('inquiries').insert([
    {
      full_name: payload.full_name.trim(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone.trim(),
      preferred_language: payload.preferred_language,
      interested_in: payload.interested_in,
      preferred_location: payload.preferred_location?.trim() || null,
      budget: payload.budget?.trim() || null,
      message: payload.message.trim(),
    },
  ]);

  if (error) {
    return { ok: false, errorMessage: formatSupabaseError(error.message) };
  }
  return { ok: true };
}

export async function saveSellerListing(
  payload: SellerListingPayload
): Promise<SaveResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      ok: false,
      errorMessage: 'Supabase environment variables are not configured.',
    };
  }

  const { error } = await supabase.from('seller_listings').insert([
    {
      property_address: payload.property_address.trim(),
      asking_price: payload.asking_price?.trim() || null,
      property_type: payload.property_type,
      seller_name: payload.seller_name.trim(),
      seller_email: payload.seller_email.trim().toLowerCase(),
      seller_phone: payload.seller_phone.trim(),
      notes: payload.notes?.trim() || null,
      photo_count: payload.photo_count,
    },
  ]);

  if (error) {
    return { ok: false, errorMessage: formatSupabaseError(error.message) };
  }
  return { ok: true };
}
