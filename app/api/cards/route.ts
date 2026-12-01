import { createCard } from "@/lib/cards/create";
import { allowRequest } from "@/lib/rate-limit";
import { clientIp, createCardSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: Request) {
  const length = Number(req.headers.get("content-length") || 0);
  if (length > 8_000_000) {
    return Response.json({ error: "That upload is too large." }, { status: 413 });
  }
  if (!allowRequest(`cards:${clientIp(req)}`, 30, 60 * 60 * 1000)) {
    return Response.json({ error: "Too many cards from this connection. Try again later." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Send the quiz answers as JSON." }, { status: 400 });
  }
  const parsed = createCardSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Check the answers and try again." }, { status: 400 });
  }
  try {
    const virtues = [...new Set(parsed.data.virtues)];
    const card = await createCard({ ...parsed.data, virtues });
    return Response.json({ id: card.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not make the card.";
    const status = /photo|Upload|MB/.test(message) ? 400 : 500;
    console.error("create card", message);
    return Response.json({ error: status === 400 ? message : "Could not make the card. Please try again." }, { status });
  }
}
