import { ensureFinal, ensurePreview } from "@/lib/cards/present";
import { cards } from "@/lib/db";
import { isUuid } from "@/lib/ids";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!isUuid(id)) return new Response("Not found", { status: 404 });
  const card = await cards().get(id);
  if (!card || card.blessings.length === 0) return new Response("Not found", { status: 404 });
  const url = new URL(req.url);
  const side = url.searchParams.get("side") === "back" ? "back" : "front";
  const wantsFinal = url.searchParams.get("variant") === "final";
  if (wantsFinal && !card.paid) {
    return new Response("This card has not been paid for.", { status: 402 });
  }
  const pair = wantsFinal ? await ensureFinal(card) : await ensurePreview(card);
  const bytes = pair[side];
  const download = url.searchParams.get("download") === "1";
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, no-store",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${card.childName}-${side}.png"`,
    },
  });
}
