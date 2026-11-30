import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { ConfirmSession } from "@/components/confirm-session";
import { PrintStub } from "@/components/print-stub";
import { Reveal } from "@/components/reveal";
import { ShareBar } from "@/components/share-bar";
import { appUrl, physicalEnabled } from "@/lib/config";
import { cards } from "@/lib/db";
import { getHero } from "@/lib/heroes";
import { isUuid } from "@/lib/ids";
import { formatMoney, physicalPriceCents } from "@/lib/pricing";

export const metadata: Metadata = { title: "Your card", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function CardPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  if (!isUuid(id)) notFound();
  const card = await cards().get(id);
  if (!card) notFound();
  const hero = getHero(card.heroId);
  const variant = card.paid ? "final" : "preview";
  const front = `/api/cards/${id}/image?side=front&variant=${variant}`;
  const back = `/api/cards/${id}/image?side=back&variant=${variant}`;
  const qr = await QRCode.toDataURL(hero.audioUrl, {
    margin: 1,
    width: 280,
    color: { dark: "#2a2118", light: "#fffaf3" },
  });
  const shareUrl = `${appUrl()}/card/${card.id}`;
  return (
    <main className="narrow">
      <ConfirmSession sessionId={query.session_id} />
      <p className="eyebrow">{card.paid ? "Ready to share" : "Preview"}</p>
      <h1 className="question">{card.childName}</h1>
      <p className="muted">{hero.name} · {hero.title}</p>
      {!card.paid && <p className="banner">This link is still the watermarked preview.</p>}
      <Reveal name={card.childName} paid={card.paid} frontSrc={front} backSrc={back} />
      <div className="panel stack" style={{ marginTop: 8 }}>
        <h2>Listen to the story</h2>
        <p className="muted">{hero.audioTitle}. Free audio of {hero.audioLabel}, King James Version.</p>
        <img className="qr" src={qr} alt={`QR code linking to audio of ${hero.audioLabel}`} />
        <a className="btn secondary" href={hero.audioUrl} target="_blank" rel="noreferrer">
          Open {hero.audioLabel}
        </a>
      </div>
      {card.paid && (
        <div className="panel stack downloads">
          <h2>Download</h2>
          <a href={`/api/cards/${id}/image?side=front&variant=final&download=1`}>Hi-res card (PNG)</a>
          <a href={`/api/cards/${id}/image?side=back&variant=final&download=1`}>Hi-res back (PNG)</a>
          <a href={`/api/cards/${id}/pdf`}>Printable PDF · card and eight blessings</a>
          {card.upsellPaid && (
            <>
              <a href={`/api/cards/${id}/extra/comic`}>Comic page</a>
              <a href={`/api/cards/${id}/extra/coloring`}>Coloring sheet</a>
              <a href={`/api/cards/${id}/extra/poster`}>Poster</a>
            </>
          )}
        </div>
      )}
      <ShareBar url={shareUrl} name={card.childName} />
      {physicalEnabled() && card.paid && (
        <PrintStub cardId={card.id} priceLabel={formatMoney(physicalPriceCents())} />
      )}
    </main>
  );
}
