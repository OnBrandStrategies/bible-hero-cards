import { cards } from "@/lib/db";
import { sendGiftEmail, sendReceiptEmail } from "@/lib/email/send";
import { renderColoring, renderComic, renderPoster } from "@/lib/card/extras";
import { renderPackPdf } from "@/lib/card/pdf";
import { assetPaths } from "@/lib/paths";
import { getObject, putObject } from "@/lib/storage";
import type { CardRecord } from "@/lib/types";
import { ensureFinal } from "@/lib/cards/present";

export async function fulfillCore(input: {
  publicId: string;
  sessionId: string;
  paymentIntentId: string | null;
}): Promise<void> {
  const existing = await cards().get(input.publicId);
  if (!existing) return;
  let card = existing;
  if (!card.paid) {
    const updated = await cards().update(card.id, {
      paid: true,
      stripeSessionId: input.sessionId,
      stripePaymentIntentId: input.paymentIntentId,
      deliveryStatus: "scheduled",
      deliverAt: card.deliverAt ?? new Date().toISOString(),
    });
    if (!updated) return;
    card = updated;
  }
  await ensureFinal(card);
  await ensurePdf(card);
  await sendReceiptIfNeeded(card);
  await sendGiftIfDue(card);
}

export async function fulfillUpsell(input: { publicId: string; sessionId: string }): Promise<void> {
  const existing = await cards().get(input.publicId);
  if (!existing || !existing.paid) return;
  let card = existing;
  if (!card.upsellPaid) {
    const updated = await cards().update(card.id, {
      upsellPaid: true,
      upsellSessionId: input.sessionId,
    });
    if (!updated) return;
    card = updated;
  }
  await ensureExtras(card);
}

export async function ensurePdf(card: CardRecord): Promise<Buffer> {
  const cached = await getObject(assetPaths.pdf(card.id));
  if (cached) return cached;
  const { front, back } = await ensureFinal(card);
  const pdf = await renderPackPdf(card, front, back);
  await putObject(assetPaths.pdf(card.id), pdf, "application/pdf");
  return pdf;
}

export async function ensureExtras(card: CardRecord): Promise<void> {
  if (!card.upsellPaid) return;
  if (!(await getObject(assetPaths.extra(card.id, "comic")))) {
    await putObject(assetPaths.extra(card.id, "comic"), await renderComic(card), "image/png");
  }
  if (!(await getObject(assetPaths.extra(card.id, "coloring")))) {
    await putObject(assetPaths.extra(card.id, "coloring"), await renderColoring(card), "image/png");
  }
  if (!(await getObject(assetPaths.extra(card.id, "poster")))) {
    const { front } = await ensureFinal(card);
    await putObject(assetPaths.extra(card.id, "poster"), await renderPoster(card, front), "image/png");
  }
}

export async function sendReceiptIfNeeded(card: CardRecord): Promise<void> {
  const fresh = await cards().get(card.id);
  if (!fresh || fresh.receiptSentAt || !fresh.buyerEmail) return;
  await sendReceiptEmail(fresh);
  await cards().update(fresh.id, { receiptSentAt: new Date().toISOString() });
}

export async function sendGiftIfDue(card: CardRecord): Promise<void> {
  const fresh = await cards().get(card.id);
  if (!fresh || fresh.giftSentAt || !fresh.paid || !fresh.recipientEmail) return;
  const due = fresh.deliverAt ? new Date(fresh.deliverAt).getTime() <= Date.now() : true;
  if (!due) return;
  await sendGiftEmail(fresh);
  await cards().update(fresh.id, {
    giftSentAt: new Date().toISOString(),
    deliveryStatus: "sent",
  });
}

export async function deliverDueGifts(): Promise<{ gifts: number; receipts: number }> {
  const now = new Date().toISOString();
  const due = await cards().listDueGifts(now);
  let gifts = 0;
  for (const card of due) {
    try {
      await sendGiftIfDue(card);
      gifts += 1;
    } catch (error) {
      console.error("Gift email failed", card.id, error instanceof Error ? error.message : "error");
    }
  }
  const receipts = await cards().listPendingReceipts();
  let sentReceipts = 0;
  for (const card of receipts) {
    try {
      await sendReceiptIfNeeded(card);
      sentReceipts += 1;
    } catch (error) {
      console.error("Receipt email failed", card.id, error instanceof Error ? error.message : "error");
    }
  }
  return { gifts, receipts: sentReceipts };
}
