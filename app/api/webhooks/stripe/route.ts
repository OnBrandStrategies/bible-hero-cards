import type Stripe from "stripe";
import { applyPaidSession } from "@/lib/cards/checkout";
import { cards } from "@/lib/db";
import { stripeSecret } from "@/lib/config";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !stripeSecret()) {
    return Response.json({ error: "Stripe webhook is not configured." }, { status: 500 });
  }
  const signature = req.headers.get("stripe-signature");
  if (!signature) return Response.json({ error: "Missing signature." }, { status: 400 });
  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, secret);
  } catch {
    return Response.json({ error: "Invalid signature." }, { status: 400 });
  }
  const fresh = await cards().claimStripeEvent(event.id, event.type);
  if (!fresh) return Response.json({ received: true, duplicate: true });
  if (event.type === "checkout.session.completed") {
    await applyPaidSession(event.data.object as Stripe.Checkout.Session);
  }
  return Response.json({ received: true });
}
