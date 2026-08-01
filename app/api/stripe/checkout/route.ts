import { NextRequest, NextResponse } from "next/server";
import { getStripe, STRIPE_PRICE_IDS } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const formData = await request.formData().catch(() => null);
  const plan = (formData?.get("plan") as string) || "growth";

  const stripe = getStripe();
  const priceId = STRIPE_PRICE_IDS[plan];

  // Demo mode: no Stripe key configured, so we simulate a successful
  // checkout and send the user straight to sign-up with the plan noted.
  if (!stripe || !priceId) {
    const redirectUrl = new URL("/sign-up", origin);
    redirectUrl.searchParams.set("plan", plan);
    redirectUrl.searchParams.set("demo_checkout", "1");
    return NextResponse.redirect(redirectUrl, { status: 303 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${origin}/dashboard/billing?checkout=success`,
    cancel_url: `${origin}/pricing?checkout=cancelled`,
  });

  return NextResponse.redirect(session.url as string, { status: 303 });
}
