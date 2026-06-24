import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { numberValue, stringValue } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const amount = numberValue(body.amount, 1, 100000);
    const cause = stringValue(body.cause, 80) || "General Fund";
    const mode = body.mode === "subscription" ? "subscription" : "payment";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || request.nextUrl.origin;
    const stripe = getStripe();

    const session = await stripe.checkout.sessions.create({
      mode,
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
      billing_address_collection: "auto",
      allow_promotion_codes: false,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "cad",
            unit_amount: Math.round(amount * 100),
            product_data: {
              name: `Dasvandh - ${cause}`,
              description:
                mode === "subscription"
                  ? "Monthly sewa contribution"
                  : "One-time sewa contribution"
            },
            ...(mode === "subscription" ? { recurring: { interval: "month" as const } } : {})
          }
        }
      ],
      metadata: {
        cause,
        donation_mode: mode
      }
    });

    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json({ error: "Unable to create Stripe Checkout session." }, { status: 500 });
  }
}
