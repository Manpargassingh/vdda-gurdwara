"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkPassword,
  clearAdminSession,
  isAdmin,
  setAdminSession
} from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { stringValue } from "@/lib/validation";

async function requireAdmin() {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }
}

// Revalidate the public pages that surface admin-managed content.
function revalidatePublicContent() {
  revalidatePath("/");
  revalidatePath("/daily-schedule");
}

export async function loginAction(formData: FormData) {
  const password = stringValue(formData.get("password"), 200);
  if (!checkPassword(password)) {
    redirect("/admin/login?error=1");
  }
  await setAdminSession();
  redirect("/admin");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function saveHukamnamaAction(formData: FormData) {
  await requireAdmin();

  const date = stringValue(formData.get("hukamnama_date"), 20);
  const gurmukhi = stringValue(formData.get("gurmukhi_text"), 4000);
  if (!date || !gurmukhi) {
    redirect("/admin/hukamnama?error=missing");
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("hukamnama_entries").upsert(
    {
      hukamnama_date: date,
      gurmukhi_text: gurmukhi,
      punjabi_translation: stringValue(formData.get("punjabi_translation"), 4000),
      english_translation: stringValue(formData.get("english_translation"), 4000),
      audio_url: stringValue(formData.get("audio_url"), 600),
      updated_at: new Date().toISOString()
    },
    { onConflict: "hukamnama_date" }
  );

  if (error) {
    redirect("/admin/hukamnama?error=save");
  }

  revalidatePublicContent();
  redirect("/admin/hukamnama?saved=1");
}

export async function saveScheduleItemAction(formData: FormData) {
  await requireAdmin();

  const id = stringValue(formData.get("id"), 60);
  const payload = {
    sort_order: Number(stringValue(formData.get("sort_order"), 6)) || 0,
    time_label: stringValue(formData.get("time_label"), 60),
    punjabi: stringValue(formData.get("punjabi"), 200),
    english: stringValue(formData.get("english"), 200),
    is_active: stringValue(formData.get("is_active"), 6) === "on",
    updated_at: new Date().toISOString()
  };

  if (!payload.time_label || !payload.english) {
    redirect("/admin/schedule?error=missing");
  }

  const supabase = getSupabaseAdmin();
  const { error } = id
    ? await supabase.from("schedule_items").update(payload).eq("id", id)
    : await supabase.from("schedule_items").insert(payload);

  if (error) {
    redirect("/admin/schedule?error=save");
  }

  revalidatePublicContent();
  revalidatePath("/admin/schedule");
  redirect("/admin/schedule?saved=1");
}

export async function deleteScheduleItemAction(formData: FormData) {
  await requireAdmin();
  const id = stringValue(formData.get("id"), 60);
  if (id) {
    const supabase = getSupabaseAdmin();
    await supabase.from("schedule_items").delete().eq("id", id);
    revalidatePublicContent();
    revalidatePath("/admin/schedule");
  }
  redirect("/admin/schedule?saved=1");
}

export async function saveLangarInfoAction(formData: FormData) {
  await requireAdmin();
  const value = stringValue(formData.get("langar_info"), 2000);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("site_settings")
    .upsert({ key: "langar_info", value, updated_at: new Date().toISOString() }, { onConflict: "key" });

  if (error) {
    redirect("/admin/schedule?error=save");
  }

  revalidatePublicContent();
  redirect("/admin/schedule?saved=1");
}

const BOOKING_STATUSES = ["new", "confirmed", "cancelled", "completed"];

export async function updateBookingAction(formData: FormData) {
  await requireAdmin();

  const id = stringValue(formData.get("id"), 60);
  const status = stringValue(formData.get("status"), 20);
  if (!id || !BOOKING_STATUSES.includes(status)) {
    redirect("/admin/bookings?error=invalid");
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("booking_inquiries")
    .update({
      status,
      internal_notes: stringValue(formData.get("internal_notes"), 2000),
      updated_at: new Date().toISOString()
    })
    .eq("id", id);

  if (error) {
    redirect("/admin/bookings?error=save");
  }

  revalidatePath("/admin/bookings");
  redirect("/admin/bookings?saved=1");
}
