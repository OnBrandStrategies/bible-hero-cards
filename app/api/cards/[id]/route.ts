import { toPublicCard } from "@/lib/cards/present";
import { cards } from "@/lib/db";
import { isUuid } from "@/lib/ids";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!isUuid(id)) return Response.json({ error: "Not found." }, { status: 404 });
  const card = await cards().get(id);
  if (!card) return Response.json({ error: "Not found." }, { status: 404 });
  return Response.json(toPublicCard(card));
}
