import { physicalEnabled } from "@/lib/config";
import { cards } from "@/lib/db";
import { isUuid } from "@/lib/ids";
import { assetPaths } from "@/lib/paths";
import { getPrintProvider, PrintNotLiveError } from "@/lib/print";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!physicalEnabled()) {
    return Response.json({ error: "Printed cards are turned off." }, { status: 404 });
  }
  const body = (await req.json().catch(() => null)) as { id?: string } | null;
  const id = body?.id ?? "";
  if (!isUuid(id)) return Response.json({ error: "Not found." }, { status: 404 });
  const card = await cards().get(id);
  if (!card?.paid) return Response.json({ error: "Pay for the card first." }, { status: 402 });
  try {
    await getPrintProvider().createCardOrder({
      cardId: card.id,
      assetPath: assetPaths.final(card.id, "front"),
      shipTo: { name: "", line1: "", city: "", region: "", postalCode: "", country: "" },
    });
    return Response.json({ error: "Unexpected print result." }, { status: 500 });
  } catch (error) {
    if (error instanceof PrintNotLiveError) {
      return Response.json({ error: error.message }, { status: 501 });
    }
    throw error;
  }
}
