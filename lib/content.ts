import { getSupabaseAdmin } from "./supabase-admin";
import { schedule as defaultSchedule } from "./site-data";

export type HukamnamaEntry = {
  id: string;
  hukamnama_date: string;
  gurmukhi_text: string;
  punjabi_translation: string | null;
  english_translation: string | null;
  audio_url: string | null;
};

export type ScheduleItem = {
  id: string;
  sort_order: number;
  time_label: string;
  punjabi: string;
  english: string;
  is_active: boolean;
};

export type BookingInquiry = {
  id: string;
  booking_reference: string;
  status: string;
  first_name: string;
  last_name: string | null;
  email: string;
  phone: string;
  booking_type: string;
  requested_date: string;
  message: string | null;
  internal_notes: string | null;
  created_at: string;
};

const DEFAULT_LANGAR_INFO =
  "Langar is free and open to all. Operating hours and special Gurpurab timings are kept up to date by the committee.";

function today() {
  return new Date().toISOString().slice(0, 10);
}

// Most recent hukamnama on or before today. Returns null on any failure so
// the public Hukamnama card can fall back to its default content.
export async function getLatestHukamnama(): Promise<HukamnamaEntry | null> {
  try {
    const supabase = getSupabaseAdmin();
    const { data } = await supabase
      .from("hukamnama_entries")
      .select("id, hukamnama_date, gurmukhi_text, punjabi_translation, english_translation, audio_url")
      .lte("hukamnama_date", today())
      .order("hukamnama_date", { ascending: false })
      .limit(1)
      .maybeSingle();
    return (data as HukamnamaEntry) ?? null;
  } catch {
    return null;
  }
}

export async function getHukamnamaForDate(date: string): Promise<HukamnamaEntry | null> {
  try {
    const supabase = getSupabaseAdmin();
    const { data } = await supabase
      .from("hukamnama_entries")
      .select("id, hukamnama_date, gurmukhi_text, punjabi_translation, english_translation, audio_url")
      .eq("hukamnama_date", date)
      .maybeSingle();
    return (data as HukamnamaEntry) ?? null;
  } catch {
    return null;
  }
}

// Live schedule rows for the public pages, as [time, punjabi, english] rows
// matching the existing markup. Falls back to the hardcoded default schedule.
export async function getScheduleTuples(): Promise<ReadonlyArray<ReadonlyArray<string>>> {
  try {
    const supabase = getSupabaseAdmin();
    const { data } = await supabase
      .from("schedule_items")
      .select("time_label, punjabi, english")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (data && data.length) {
      return data.map((row) => [row.time_label, row.punjabi, row.english]);
    }
    return defaultSchedule;
  } catch {
    return defaultSchedule;
  }
}

// Full schedule rows (including inactive) for the admin editor.
export async function getScheduleItems(): Promise<ScheduleItem[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data } = await supabase
      .from("schedule_items")
      .select("id, sort_order, time_label, punjabi, english, is_active")
      .order("sort_order", { ascending: true });
    return (data as ScheduleItem[]) ?? [];
  } catch {
    return [];
  }
}

export async function getSetting(key: string, fallback: string): Promise<string> {
  try {
    const supabase = getSupabaseAdmin();
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", key)
      .maybeSingle();
    return data?.value ?? fallback;
  } catch {
    return fallback;
  }
}

export function getLangarInfo() {
  return getSetting("langar_info", DEFAULT_LANGAR_INFO);
}

export async function getBookingInquiries(): Promise<BookingInquiry[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data } = await supabase
      .from("booking_inquiries")
      .select(
        "id, booking_reference, status, first_name, last_name, email, phone, booking_type, requested_date, message, internal_notes, created_at"
      )
      .order("created_at", { ascending: false })
      .limit(200);
    return (data as BookingInquiry[]) ?? [];
  } catch {
    return [];
  }
}
