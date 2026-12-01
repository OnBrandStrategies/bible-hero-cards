import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { appUrl, resendConfigured } from "@/lib/config";
import { htmlEscape } from "@/lib/text";
import type { CardRecord } from "@/lib/types";
import { getHero } from "@/lib/heroes";

export async function sendGiftEmail(card: CardRecord): Promise<void> {
  if (!card.recipientEmail) return;
  const hero = getHero(card.heroId);
  const link = `${appUrl()}/card/${card.id}`;
  const note = card.giftNote
    ? `<p style="font-size:16px;line-height:1.5;color:#3a271c">${htmlEscape(card.giftNote)}</p>`
    : "";
  const html = shell(`
    <p style="font-size:16px;line-height:1.5;color:#3a271c">A Bible hero card is ready for ${htmlEscape(card.childName)}.</p>
    ${note}
    <p style="font-size:16px;line-height:1.5;color:#3a271c">It tells a little of the story of ${htmlEscape(hero.name)}, with a verse from the King James Version and a short blessing.</p>
    ${button(link, "Open the card")}
    <p style="font-size:13px;line-height:1.5;color:#6f5848">If the button does not open, copy this link:<br>${htmlEscape(link)}</p>
  `);
  await deliver({
    to: card.recipientEmail,
    subject: `A Bible hero card for ${card.childName}`,
    html,
    cardId: card.id,
    kind: "gift",
  });
}

export async function sendReceiptEmail(card: CardRecord): Promise<void> {
  if (!card.buyerEmail) return;
  const link = `${appUrl()}/card/${card.id}`;
  const deleteLink = `${appUrl()}/privacy/delete?card=${card.id}&token=${card.deletionToken}`;
  const when = card.deliverAt
    ? new Date(card.deliverAt).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })
    : "soon";
  const html = shell(`
    <p style="font-size:16px;line-height:1.5;color:#3a271c">Thank you. ${htmlEscape(card.childName)}'s card is paid for.</p>
    <p style="font-size:16px;line-height:1.5;color:#3a271c">The gift email ${
      card.recipientEmail && card.recipientEmail !== card.buyerEmail
        ? `to ${htmlEscape(card.recipientEmail)} is set for ${htmlEscape(when)}.`
        : "is on its way, unless you chose a later date."
    }</p>
    ${button(link, "View the card")}
    <p style="font-size:14px;line-height:1.5;color:#6f5848">The reveal page has the printable PDF and the hi-res image.</p>
    <p style="font-size:14px;line-height:1.5;color:#6f5848">To delete the photo and personal details, open <a href="${htmlEscape(deleteLink)}">the deletion page</a> and confirm. Keep this code: ${htmlEscape(card.deletionToken)}</p>
  `);
  await deliver({
    to: card.buyerEmail,
    subject: `Your Bible Hero Card order for ${card.childName}`,
    html,
    cardId: card.id,
    kind: "receipt",
  });
}

function shell(inner: string): string {
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f4efe4;font-family:Georgia,serif">
    <div style="max-width:520px;margin:0 auto;background:#fffaf3;border:1px solid #e2d3bc;border-radius:16px;padding:28px">
      <p style="margin:0 0 12px;font-family:sans-serif;letter-spacing:0.12em;font-size:12px;color:#8d3b3b">BIBLE HERO CARDS</p>
      ${inner}
    </div>
  </body></html>`;
}

function button(href: string, label: string): string {
  return `<p style="margin:24px 0"><a href="${htmlEscape(href)}" style="display:inline-block;background:#7c2f3b;color:#fffaf3;text-decoration:none;padding:12px 18px;border-radius:999px;font-family:sans-serif;font-size:16px">${htmlEscape(label)}</a></p>`;
}

async function deliver(message: {
  to: string;
  subject: string;
  html: string;
  cardId: string;
  kind: string;
}): Promise<void> {
  if (!resendConfigured()) {
    const dir = path.join(process.cwd(), ".data", "outbox");
    await mkdir(dir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    await writeFile(
      path.join(dir, `${stamp}-${message.kind}-${message.cardId}.json`),
      JSON.stringify({ ...message, createdAt: new Date().toISOString(), provider: "mock" }, null, 2),
    );
    return;
  }
  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM_EMAIL as string;
  const result = await resend.emails.send({
    from,
    to: message.to,
    subject: message.subject,
    html: message.html,
  });
  if (result.error) {
    throw new Error(result.error.message);
  }
}
