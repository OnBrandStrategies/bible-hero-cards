import { fulfillCore } from "@/lib/cards/fulfill";
import { cards } from "@/lib/db";
import { isUuid } from "@/lib/ids";
import { paymentMode } from "@/lib/config";
import { createCoreCheckout } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { id?: string } | null;
  const id = body?.id ?? "";
  if (!isUuid(id)) return Response.json({ error: "Not found." }, { status: 404 });
  const card = await cards().get(id);
  if (!card) return Response.json({ error: "Not found." }, { status: 404 });
  if (!card.buyerEmail || !card.recipientEmail) {
    return Response.json({ error: "Add the email addresses before checkout." }, { status: 400 });
  }
  if (card.paid) return Response.json({ url: `/upsell/${card.id}` });

  const mode = paymentMode();
  if (mode === "demo") {
    await fulfillCore({
      publicId: card.id,
      sessionId: `demo_core_${card.id}`,
      paymentIntentId: null,
    });
    return Response.json({ url: `/upsell/${card.id}?demo=1` });
  }
  if (mode === "unconfigured") {
    return Response.json({ error: "Payments are not configured yet." }, { status: 503 });
  }
  try {
    const url = await createCoreCheckout(card);
    return Response.json({ url });
  } catch (error) {
    console.error("checkout", error instanceof Error ? error.message : "error");
    return Response.json({ error: "Could not start checkout." }, { status: 500 });
  }
}
