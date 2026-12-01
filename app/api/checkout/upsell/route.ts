import { fulfillUpsell } from "@/lib/cards/fulfill";
import { paymentMode } from "@/lib/config";
import { cards } from "@/lib/db";
import { isUuid } from "@/lib/ids";
import { createUpsellCheckout } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { id?: string } | null;
  const id = body?.id ?? "";
  if (!isUuid(id)) return Response.json({ error: "Not found." }, { status: 404 });
  const card = await cards().get(id);
  if (!card || !card.paid) return Response.json({ error: "Pay for the card first." }, { status: 402 });
  if (card.upsellPaid) return Response.json({ url: `/card/${card.id}` });

  const mode = paymentMode();
  if (mode === "demo") {
    await fulfillUpsell({ publicId: card.id, sessionId: `demo_upsell_${card.id}` });
    return Response.json({ url: `/card/${card.id}?upsell=1` });
  }
  if (mode === "unconfigured") {
    return Response.json({ error: "Payments are not configured yet." }, { status: 503 });
  }
  try {
    const url = await createUpsellCheckout(card);
    return Response.json({ url });
  } catch (error) {
    console.error("upsell", error instanceof Error ? error.message : "error");
    return Response.json({ error: "Could not start checkout." }, { status: 500 });
  }
}
