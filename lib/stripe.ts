import Stripe from "stripe";
import { appUrl, stripeSecret } from "@/lib/config";
import { cardPriceCents, upsellPriceCents } from "@/lib/pricing";
import type { CardRecord } from "@/lib/types";

let stripe: Stripe | null = null;

export function getStripe(): Stripe {
  const key = stripeSecret();
  if (!key) throw new Error("Stripe test key is not configured.");
  if (!stripe) stripe = new Stripe(key, { typescript: true });
  return stripe;
}

export async function createCoreCheckout(card: CardRecord): Promise<string> {
  const session = await getStripe().checkout.sessions.create({
    mode: "payment",
    customer_email: card.buyerEmail ?? undefined,
    client_reference_id: card.id,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: cardPriceCents(),
          product_data: {
            name: "Bible Hero Card Pack",
            description: `A personalized card and eight verse blessings for ${card.childName}. Test mode.`,
          },
        },
      },
    ],
    metadata: { card_id: card.id, product: "core" },
    success_url: `${appUrl()}/upsell/${card.id}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl()}/preview/${card.id}`,
  });
  if (!session.url) throw new Error("Stripe did not return a checkout URL.");
  return session.url;
}

export async function createUpsellCheckout(card: CardRecord): Promise<string> {
  const session = await getStripe().checkout.sessions.create({
    mode: "payment",
    customer_email: card.buyerEmail ?? undefined,
    client_reference_id: card.id,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: upsellPriceCents(),
          product_data: {
            name: "Story bundle",
            description: `A comic page, coloring sheet, and poster for ${card.childName}. Test mode.`,
          },
        },
      },
    ],
    metadata: { card_id: card.id, product: "upsell" },
    success_url: `${appUrl()}/card/${card.id}?upsell=1&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl()}/upsell/${card.id}`,
  });
  if (!session.url) throw new Error("Stripe did not return a checkout URL.");
  return session.url;
}
