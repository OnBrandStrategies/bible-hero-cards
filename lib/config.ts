import { cardPriceCents, physicalPriceCents, upsellPriceCents } from "@/lib/pricing";

export type PaymentMode = "stripe" | "demo" | "unconfigured";

export function appUrl(): string {
  const raw = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

export function hasSupabase(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function stripeSecret(): string | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) return null;
  if (key.startsWith("sk_live") || key.startsWith("rk_live")) {
    console.error("Refusing a live Stripe secret key. Use a test key (sk_test_...).");
    return null;
  }
  return key;
}

export function paymentMode(): PaymentMode {
  if (stripeSecret()) return "stripe";
  if (process.env.NODE_ENV !== "production") return "demo";
  if (process.env.ALLOW_DEMO_CHECKOUT === "true") return "demo";
  return "unconfigured";
}

export function physicalEnabled(): boolean {
  return process.env.FEATURE_PHYSICAL_CARD === "true";
}

export function pixelId(): string | null {
  const id = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  if (!id || !/^\d{5,20}$/.test(id)) return null;
  return id;
}

export function publicConfig() {
  return {
    cardPriceCents: cardPriceCents(),
    upsellPriceCents: upsellPriceCents(),
    physicalPriceCents: physicalPriceCents(),
    physicalEnabled: physicalEnabled(),
    payments: paymentMode(),
    pixelId: pixelId(),
  };
}

export function geminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

export function resendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim() && process.env.RESEND_FROM_EMAIL?.trim());
}
