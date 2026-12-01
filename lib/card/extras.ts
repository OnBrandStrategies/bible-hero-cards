import { sceneMarkup } from "@/lib/card/scenes";
import { getHero } from "@/lib/heroes";
import { rasterize } from "@/lib/card/raster";
import { xmlEscape, wrapText } from "@/lib/text";
import type { CardRecord } from "@/lib/types";

export async function renderComic(card: CardRecord): Promise<Buffer> {
  const hero = getHero(card.heroId);
  const panels = hero.comic
    .map((caption, index) => {
      const y = 150 + index * 300;
      return `
        <g transform="translate(40 ${y})">
          <rect width="920" height="270" rx="16" fill="#fffaf3" stroke="#a68445" stroke-width="4"/>
          <g transform="translate(16 16) scale(0.42)">${sceneMarkup(hero.id)}</g>
          <text x="300" y="120" font-family="Fraunces Display" font-size="28" fill="#3a271c">${xmlEscape(`${index + 1}`)}</text>
          ${wrapText(caption, 32)
            .slice(0, 4)
            .map(
              (line, lineIndex) =>
                `<text x="340" y="${110 + lineIndex * 34}" font-family="Source Sans 3" font-size="24" fill="#3a271c">${xmlEscape(line)}</text>`,
            )
            .join("")}
        </g>`;
    })
    .join("");
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1400" viewBox="0 0 1000 1400">
  <rect width="1000" height="1400" fill="#f6ead7"/>
  <text x="50" y="70" font-family="Fraunces Display" font-size="36" font-weight="700" fill="#3a271c">${xmlEscape(`${card.childName} and the story of ${hero.name}`)}</text>
  <text x="50" y="110" font-family="Source Sans 3" font-size="18" fill="#6f5848">${xmlEscape(hero.summary)}</text>
  ${panels}
</svg>`;
  return rasterize(svg, 1000);
}

export async function renderColoring(card: CardRecord): Promise<Buffer> {
  const hero = getHero(card.heroId);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1400" viewBox="0 0 1000 1400">
  <rect width="1000" height="1400" fill="#ffffff"/>
  <text x="50" y="80" font-family="Fraunces Display" font-size="36" fill="#222">${xmlEscape(`Color ${card.childName}'s story`)}</text>
  <text x="50" y="120" font-family="Source Sans 3" font-size="20" fill="#444">${xmlEscape(hero.name)}</text>
  <g transform="translate(80 180) scale(1.3)" fill="none" stroke="#222" stroke-width="3">
    ${sceneMarkup(hero.id)
      .replace(/\sfill="[^"]*"/g, "")
      .replace(/\sstroke="[^"]*"/g, "")
      .replace(/\sstroke-width="[^"]*"/g, "")}
  </g>
  <text x="50" y="1320" font-family="Source Sans 3" font-size="18" fill="#444">Print this page and color the story.</text>
</svg>`;
  return rasterize(svg, 1000);
}

export async function renderPoster(card: CardRecord, frontPng: Buffer): Promise<Buffer> {
  const hero = getHero(card.heroId);
  const verse = card.blessings[0];
  const data = `data:image/png;base64,${frontPng.toString("base64")}`;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1800" viewBox="0 0 1200 1800">
  <rect width="1200" height="1800" fill="#f4efe4"/>
  <text x="80" y="90" font-family="Source Sans 3" font-size="22" letter-spacing="4" fill="#8d3b3b">BIBLE HERO CARDS</text>
  <image href="${data}" x="225" y="130" width="750" height="1050"/>
  <text x="80" y="1240" font-family="Fraunces Display" font-size="32" font-weight="700" fill="#3a271c">${xmlEscape(verse?.ref ?? hero.name)}</text>
  ${wrapText(verse?.text ?? "", 52)
    .slice(0, 6)
    .map(
      (line, index) =>
        `<text x="80" y="${1300 + index * 36}" font-family="Fraunces Display" font-size="24" fill="#3a271c">${xmlEscape(line)}</text>`,
    )
    .join("")}
  ${wrapText(verse?.blessing ?? "", 58)
    .slice(0, 4)
    .map(
      (line, index) =>
        `<text x="80" y="${1540 + index * 32}" font-family="Source Sans 3" font-size="22" fill="#5c4d3e">${xmlEscape(line)}</text>`,
    )
    .join("")}
  <text x="80" y="1720" font-family="Source Sans 3" font-size="16" fill="#6f5848">King James Version. The blessing under the verse is an original word, not scripture.</text>
</svg>`;
  return rasterize(svg, 1200);
}
