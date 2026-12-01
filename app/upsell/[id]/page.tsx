import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UpsellActions } from "@/components/upsell";
import { cards } from "@/lib/db";
import { isUuid } from "@/lib/ids";
import { formatMoney, upsellPriceCents, cardPriceCents } from "@/lib/pricing";

export const metadata: Metadata = { title: "Add a story bundle", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function UpsellPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ session_id?: string; demo?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  if (!isUuid(id)) notFound();
  const card = await cards().get(id);
  if (!card) notFound();
  return (
    <main className="narrow">
      <p className="kicker">If you want more to print</p>
      <h1 className="question">A comic, a coloring sheet, and a poster.</h1>
      <p className="muted">
        Four quiet panels of {card.childName}&apos;s hero, a page to color, and the card large enough for a wall.
        {" "}{formatMoney(upsellPriceCents())}. Or go on without them.
      </p>
      <UpsellActions
        cardId={card.id}
        paid={card.paid}
        upsellPaid={card.upsellPaid}
        priceLabel={formatMoney(upsellPriceCents())}
        sessionId={query.session_id}
        demo={query.demo === "1"}
        cardPriceCents={cardPriceCents()}
      />
    </main>
  );
}
