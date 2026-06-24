import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { emailValue, stringValue } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = stringValue(body.name, 120);
    const email = emailValue(body.email);
    const phone = stringValue(body.phone, 40);
    const bookingType = stringValue(body.bookingType, 80);
    const requestedDate = stringValue(body.requestedDate, 20);

    if (!name || !email || !phone || !bookingType || !requestedDate) {
      return NextResponse.json({ error: "Missing required booking fields." }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("booking_inquiries")
      .insert({
        first_name: name,
        email,
        phone,
        booking_type: bookingType,
        requested_date: requestedDate,
        message: stringValue(body.message, 2000),
        preferred_language: "en",
        status: "new",
        source: "website"
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ bookingId: data.id });
  } catch {
    return NextResponse.json({ error: "Unable to create booking inquiry." }, { status: 500 });
  }
}
