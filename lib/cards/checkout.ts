import type Stripe from "stripe";
import { fulfillCore, fulfillUpsell } from "@/lib/cards/fulfill";

export async function applyPaidSession(session: Stripe.Checkout.Session): Promise<void> {
  if (session.payment_status !== "paid") return;
  const cardId = session.metadata?.card_id;
  const product = session.metadata?.product;
  if (!cardId) return;
  const paymentIntent =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id ?? null;
  if (product === "upsell") {
    await fulfillUpsell({ publicId: cardId, sessionId: session.id });
    return;
  }
  await fulfillCore({
    publicId: cardId,
    sessionId: session.id,
    paymentIntentId: paymentIntent,
  });
}
