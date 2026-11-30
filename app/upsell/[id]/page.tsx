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
      <p className="eyebrow">One more offer</p>
      <h1 className="question">Add a comic, a coloring sheet, and a poster.</h1>
      <p className="muted">
        A four-panel retelling of {card.childName}&apos;s hero, a page to color, and a poster of the card.
        {" "}{formatMoney(upsellPriceCents())}, once. You can skip it.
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
