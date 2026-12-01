import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { CardRecord } from "@/lib/types";
import { getHero } from "@/lib/heroes";

export async function renderPackPdf(card: CardRecord, front: Buffer, back: Buffer): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  const serif = await pdf.embedFont(StandardFonts.TimesRoman);
  const serifBold = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const sans = await pdf.embedFont(StandardFonts.Helvetica);
  const hero = getHero(card.heroId);
  const ink = rgb(0.16, 0.12, 0.09);
  const muted = rgb(0.4, 0.32, 0.24);

  const cover = pdf.addPage([612, 792]);
  cover.drawText("Bible Hero Cards", { x: 54, y: 740, size: 12, font: sans, color: muted });
  cover.drawText(pdfSafe(`A card for ${card.childName}`), {
    x: 54,
    y: 708,
    size: 26,
    font: serifBold,
    color: ink,
  });
  cover.drawText(pdfSafe(`${hero.name} · ${hero.title}`), {
    x: 54,
    y: 680,
    size: 14,
    font: sans,
    color: muted,
  });
  cover.drawText("Cut on the line. The card is 2.5 by 3.5 inches.", {
    x: 54,
    y: 650,
    size: 11,
    font: sans,
    color: muted,
  });

  const frontImage = await pdf.embedPng(front);
  const backImage = await pdf.embedPng(back);
  const cardW = 180;
  const cardH = 252;
  drawCropped(cover, frontImage, 54, 360, cardW, cardH);
  drawCropped(cover, backImage, 280, 360, cardW, cardH);
  cover.drawText("Front", { x: 54, y: 340, size: 11, font: sans, color: muted });
  cover.drawText("Back", { x: 280, y: 340, size: 11, font: sans, color: muted });
  cover.drawText("Verses are from the King James Version. Blessings are original words, not scripture.", {
    x: 54,
    y: 72,
    size: 10,
    font: sans,
    color: muted,
  });

  let page = pdf.addPage([612, 792]);
  let y = 740;
  page.drawText(pdfSafe(`Eight blessings for ${card.childName}`), {
    x: 54,
    y,
    size: 18,
    font: serifBold,
    color: ink,
  });
  y -= 36;

  card.blessings.forEach((item, index) => {
    const verseLines = wrap(item.text, serif, 12, 500);
    const blessLines = wrap(item.blessing, sans, 11, 500);
    const block = 28 + verseLines.length * 16 + blessLines.length * 15 + 28;
    if (y - block < 54) {
      page = pdf.addPage([612, 792]);
      y = 740;
    }
    page.drawText(pdfSafe(`${index + 1}. ${item.ref}`), { x: 54, y, size: 12, font: serifBold, color: ink });
    y -= 18;
    for (const line of verseLines) {
      page.drawText(pdfSafe(line), { x: 54, y, size: 12, font: serif, color: ink });
      y -= 16;
    }
    y -= 4;
    for (const line of blessLines) {
      page.drawText(pdfSafe(line), { x: 54, y, size: 11, font: sans, color: muted });
      y -= 15;
    }
    y -= 16;
  });

  return Buffer.from(await pdf.save());
}

function drawCropped(
  page: ReturnType<PDFDocument["addPage"]>,
  image: Awaited<ReturnType<PDFDocument["embedPng"]>>,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  page.drawRectangle({
    x: x - 6,
    y: y - 6,
    width: w + 12,
    height: h + 12,
    borderColor: rgb(0.55, 0.4, 0.22),
    borderWidth: 0.6,
  });
  page.drawImage(image, { x, y, width: w, height: h });
}

function pdfSafe(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, "");
}

function wrap(text: string, font: { widthOfTextAtSize: (t: string, s: number) => number }, size: number, max: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}
