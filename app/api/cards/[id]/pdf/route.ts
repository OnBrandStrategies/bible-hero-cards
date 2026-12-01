import { ensurePdf } from "@/lib/cards/fulfill";
import { cards } from "@/lib/db";
import { isUuid } from "@/lib/ids";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!isUuid(id)) return new Response("Not found", { status: 404 });
  const card = await cards().get(id);
  if (!card) return new Response("Not found", { status: 404 });
  if (!card.paid) return new Response("This card has not been paid for.", { status: 402 });
  const pdf = await ensurePdf(card);
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Cache-Control": "private, no-store",
      "Content-Disposition": `attachment; filename="${card.childName}-bible-hero-card.pdf"`,
    },
  });
}
