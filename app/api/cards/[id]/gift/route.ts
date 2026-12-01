import { cards } from "@/lib/db";
import { isUuid } from "@/lib/ids";
import { giftSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!isUuid(id)) return Response.json({ error: "Not found." }, { status: 404 });
  const card = await cards().get(id);
  if (!card) return Response.json({ error: "Not found." }, { status: 404 });
  if (card.paid) return Response.json({ error: "This card is already paid for." }, { status: 409 });
  const parsed = giftSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Check the gift details." }, { status: 400 });
  }
  let deliverAt: string;
  try {
    deliverAt = resolveDelivery(parsed.data.sendNow, parsed.data.deliverDate);
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Check the date." }, { status: 400 });
  }
  await cards().update(id, {
    buyerEmail: parsed.data.buyerEmail,
    recipientEmail: parsed.data.recipientEmail,
    giftNote: parsed.data.giftNote ? parsed.data.giftNote : null,
    deliverAt,
    deliveryStatus: "draft",
  });
  return Response.json({ ok: true });
}

function resolveDelivery(sendNow: boolean, deliverDate?: string): string {
  if (sendNow || !deliverDate) return new Date().toISOString();
  const date = new Date(`${deliverDate}T15:00:00.000Z`);
  if (Number.isNaN(date.getTime())) throw new Error("Choose a valid date.");
  const latest = Date.now() + 370 * 24 * 60 * 60 * 1000;
  if (date.getTime() < Date.now() - 24 * 60 * 60 * 1000 || date.getTime() > latest) {
    throw new Error("Choose a date within the next year.");
  }
  return date.toISOString();
}
