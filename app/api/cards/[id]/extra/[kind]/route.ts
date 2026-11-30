import { ensureExtras } from "@/lib/cards/fulfill";
import { cards } from "@/lib/db";
import { isUuid } from "@/lib/ids";
import { assetPaths } from "@/lib/paths";
import { getObject } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KINDS = ["comic", "coloring", "poster"] as const;

export async function GET(_req: Request, ctx: { params: Promise<{ id: string; kind: string }> }) {
  const { id, kind } = await ctx.params;
  if (!isUuid(id) || !KINDS.includes(kind as (typeof KINDS)[number])) {
    return new Response("Not found", { status: 404 });
  }
  const card = await cards().get(id);
  if (!card) return new Response("Not found", { status: 404 });
  if (!card.upsellPaid) return new Response("This bundle has not been paid for.", { status: 402 });
  await ensureExtras(card);
  const extraKind = kind as (typeof KINDS)[number];
  const bytes = await getObject(assetPaths.extra(id, extraKind));
  if (!bytes) return new Response("Not ready", { status: 404 });
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, no-store",
      "Content-Disposition": `attachment; filename="${card.childName}-${extraKind}.png"`,
    },
  });
}
