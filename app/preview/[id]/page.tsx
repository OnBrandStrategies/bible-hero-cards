import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GiftForm } from "@/components/gift-form";
import { TrackOnView } from "@/components/pixel";
import { Reveal } from "@/components/reveal";
import { paymentMode } from "@/lib/config";
import { cards } from "@/lib/db";
import { getHero } from "@/lib/heroes";
import { isUuid } from "@/lib/ids";
import { cardPriceCents, formatMoney } from "@/lib/pricing";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const card = await cards().get(id);
  if (!card) notFound();
  const hero = getHero(card.heroId);
  const front = `/api/cards/${id}/image?side=front&variant=preview`;
  const back = `/api/cards/${id}/image?side=back&variant=preview`;
  return (
    <main className="narrow">
      <TrackOnView event="ViewContent" onceKey={`preview-${id}`} />
      <p className="eyebrow">Free preview</p>
      <h1 className="question">{card.childName} and {hero.name}</h1>
      <p className="muted">The watermark is part of the image. Paying removes it and unlocks the print file.</p>
      <Reveal name={card.childName} paid={false} frontSrc={front} backSrc={back} />
      <div className="panel stack" style={{ marginTop: 18 }}>
        <h2>Send it as a gift</h2>
        <GiftForm
          cardId={card.id}
          paid={card.paid}
          priceLabel={formatMoney(cardPriceCents())}
          payments={paymentMode()}
        />
      </div>
    </main>
  );
}
