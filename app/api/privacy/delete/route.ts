import { deleteCardData } from "@/lib/cards/privacy";
import { allowRequest } from "@/lib/rate-limit";
import { clientIp, deleteSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!allowRequest(`delete:${clientIp(req)}`, 10, 60 * 60 * 1000)) {
    return Response.json({ error: "Too many attempts. Try again later." }, { status: 429 });
  }
  const parsed = deleteSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Check the card link and deletion code." }, { status: 400 });
  const ok = await deleteCardData(parsed.data.cardId, parsed.data.token);
  if (!ok) return Response.json({ error: "That code does not match a card we still have." }, { status: 404 });
  return Response.json({ ok: true });
}
