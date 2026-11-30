import { getHero } from "@/lib/heroes";
import type { CardRecord, PublicCard } from "@/lib/types";
import { assetPaths } from "@/lib/paths";
import { getObject } from "@/lib/storage";
import type { CardFaceInput } from "@/lib/card/svg";
import { renderCardPair } from "@/lib/card/raster";

export function toPublicCard(card: CardRecord): PublicCard {
  const hero = getHero(card.heroId);
  return {
    id: card.id,
    childName: card.childName,
    ageRange: card.ageRange,
    heroId: card.heroId,
    heroName: hero.name,
    heroTitle: hero.title,
    virtues: card.virtues,
    cardStyle: card.cardStyle,
    stats: card.stats,
    blessings: card.blessings,
    paid: card.paid,
    upsellPaid: card.upsellPaid,
    audioUrl: hero.audioUrl,
    audioLabel: hero.audioLabel,
    audioTitle: hero.audioTitle,
    deliveryStatus: card.deliveryStatus,
  };
}

export async function faceInput(card: CardRecord, watermark: boolean): Promise<CardFaceInput> {
  const photo = card.photoPath ? await getObject(card.photoPath) : null;
  const art = card.artPath ? await getObject(card.artPath) : null;
  return {
    childName: card.childName,
    heroId: card.heroId,
    cardStyle: card.cardStyle,
    stats: card.stats,
    blessing: card.blessings[0],
    watermark,
    likenessInArt: card.likenessInArt,
    photoDataUrl: photo ? `data:image/jpeg;base64,${photo.toString("base64")}` : null,
    artDataUrl: art ? `data:image/png;base64,${art.toString("base64")}` : null,
  };
}

export async function ensurePreview(card: CardRecord): Promise<{ front: Buffer; back: Buffer }> {
  const cachedFront = await getObject(assetPaths.preview(card.id, "front"));
  const cachedBack = await getObject(assetPaths.preview(card.id, "back"));
  if (cachedFront && cachedBack) return { front: cachedFront, back: cachedBack };
  const pair = await renderCardPair(await faceInput(card, true), 900);
  const { putObject } = await import("@/lib/storage");
  await putObject(assetPaths.preview(card.id, "front"), pair.front, "image/png");
  await putObject(assetPaths.preview(card.id, "back"), pair.back, "image/png");
  return pair;
}

export async function ensureFinal(card: CardRecord): Promise<{ front: Buffer; back: Buffer }> {
  const cachedFront = await getObject(assetPaths.final(card.id, "front"));
  const cachedBack = await getObject(assetPaths.final(card.id, "back"));
  if (cachedFront && cachedBack) return { front: cachedFront, back: cachedBack };
  const pair = await renderCardPair(await faceInput(card, false), 1500);
  const { putObject } = await import("@/lib/storage");
  await putObject(assetPaths.final(card.id, "front"), pair.front, "image/png");
  await putObject(assetPaths.final(card.id, "back"), pair.back, "image/png");
  return pair;
}
