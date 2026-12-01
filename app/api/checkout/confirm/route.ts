import { applyPaidSession } from "@/lib/cards/checkout";
import { stripeSecret } from "@/lib/config";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!stripeSecret()) return Response.json({ ok: true, skipped: true });
  const body = (await req.json().catch(() => null)) as { sessionId?: string } | null;
  const sessionId = body?.sessionId ?? "";
  if (!sessionId.startsWith("cs_")) return Response.json({ error: "Unknown session." }, { status: 400 });
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    await applyPaidSession(session);
    return Response.json({ ok: true, paid: session.payment_status === "paid" });
  } catch (error) {
    console.error("confirm", error instanceof Error ? error.message : "error");
    return Response.json({ error: "Could not confirm the payment." }, { status: 400 });
  }
}
