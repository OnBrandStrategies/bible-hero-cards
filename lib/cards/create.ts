import { randomUUID } from "crypto";
import { buildBlessings } from "@/lib/blessings";
import { cards } from "@/lib/db";
import { orderedVerses, getHero } from "@/lib/heroes";
import { assetPaths } from "@/lib/paths";
import { normalizePhoto } from "@/lib/photo";
import { getStoryProvider } from "@/lib/providers";
import { storyStats } from "@/lib/stats";
import { putObject } from "@/lib/storage";
import { STYLE_LABELS, VIRTUE_LABELS, type CardRecord } from "@/lib/types";
import type { z } from "zod";
import type { createCardSchema } from "@/lib/validation";
import { ensurePreview } from "@/lib/cards/present";

export async function createCard(input: z.infer<typeof createCardSchema>): Promise<CardRecord> {
  const hero = getHero(input.heroId);
  const id = randomUUID();
  const now = new Date().toISOString();
  let photoPath: string | null = null;
  let photoBytes: Buffer | null = null;
  if (input.photoDataUrl) {
    photoBytes = await normalizePhoto(input.photoDataUrl);
    photoPath = assetPaths.photo(id);
    await putObject(photoPath, photoBytes, "image/jpeg");
  }

  const verses = orderedVerses(hero, input.ageRange);
  const provider = getStoryProvider();
  const [generated, art] = await Promise.all([
    provider.writeBlessings({
      childName: input.childName,
      ageRange: input.ageRange,
      heroName: hero.name,
      virtues: input.virtues.map((virtue) => VIRTUE_LABELS[virtue]),
      themes: verses.map((verse) => verse.theme),
    }),
    provider.generateArt({
      heroName: hero.name,
      scenePrompt: hero.scenePrompt,
      childName: input.childName,
      ageRange: input.ageRange,
      styleName: STYLE_LABELS[input.cardStyle].name,
      photo: photoBytes ? { bytes: photoBytes, mime: "image/jpeg" } : undefined,
    }),
  ]);

  let artPath: string | null = null;
  if (art) {
    artPath = assetPaths.art(id);
    await putObject(artPath, art.bytes, "image/png");
  }

  const card: CardRecord = {
    id,
    deletionToken: randomUUID(),
    childName: input.childName,
    ageRange: input.ageRange,
    heroId: input.heroId,
    virtues: input.virtues,
    cardStyle: input.cardStyle,
    photoPath,
    artPath,
    likenessInArt: Boolean(art?.likeness),
    buyerEmail: null,
    recipientEmail: null,
    giftNote: null,
    deliverAt: null,
    deliveryStatus: "draft",
    blessings: buildBlessings({
      hero,
      childName: input.childName,
      ageRange: input.ageRange,
      virtues: input.virtues,
      generated,
    }),
    stats: storyStats(input.heroId, input.virtues),
    paid: false,
    upsellPaid: false,
    stripeSessionId: null,
    stripePaymentIntentId: null,
    upsellSessionId: null,
    giftSentAt: null,
    receiptSentAt: null,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
  };

  await cards().insert(card);
  await ensurePreview(card);
  return card;
}
