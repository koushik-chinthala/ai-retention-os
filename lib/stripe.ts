import Stripe from "stripe";

let stripeClient: Stripe | null = null;

/**
 * Lazily creates a Stripe client only if STRIPE_SECRET_KEY is present.
 * Keeps the app runnable in demo mode without any billing keys configured.
 */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!stripeClient) {
    // No pinned apiVersion: avoids a build-time type mismatch if the
    // installed `stripe` package expects a different literal version string
    // than whatever is hardcoded here. Falls back to the account's default.
    stripeClient = new Stripe(key);
  }
  return stripeClient;
}

export const STRIPE_PRICE_IDS: Record<string, string | undefined> = {
  growth: process.env.STRIPE_PRICE_GROWTH,
  scale: process.env.STRIPE_PRICE_SCALE,
};
