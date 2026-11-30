import { sceneMarkup } from "@/lib/card/scenes";
import { getHero } from "@/lib/heroes";
import { xmlEscape, wrapText } from "@/lib/text";
import type { CardStyle, HeroId, StoryStats, VerseBlessing } from "@/lib/types";

export type CardFaceInput = {
  childName: string;
  heroId: HeroId;
  cardStyle: CardStyle;
  stats: StoryStats;
  blessing: VerseBlessing;
  watermark: boolean;
  photoDataUrl?: string | null;
  artDataUrl?: string | null;
  likenessInArt: boolean;
};

type Palette = {
  bg: string;
  ink: string;
  muted: string;
  accent: string;
  frame: string;
  panel: string;
};

const PALETTES: Record<CardStyle, Palette> = {
  storybook: {
    bg: "#f6ead7",
    ink: "#3a271c",
    muted: "#6f5848",
    accent: "#8d3b3b",
    frame: "#fffaf3",
    panel: "#fffaf3",
  },
  "stained-glass": {
    bg: "#1b2433",
    ink: "#f6e7c6",
    muted: "#d9c39a",
    accent: "#e0b15c",
    frame: "#121826",
    panel: "#101622",
  },
  parchment: {
    bg: "#efe2c8",
    ink: "#3a2c1c",
    muted: "#6a5640",
    accent: "#4f6840",
    frame: "#f7f1e3",
    panel: "#fbf6ec",
  },
  "starry-night": {
    bg: "#161d36",
    ink: "#f4e6c4",
    muted: "#c9c3e4",
    accent: "#e2b65a",
    frame: "#10162c",
    panel: "#12182f",
  },
};

export function buildCardSvg(side: "front" | "back", input: CardFaceInput): string {
  const palette = PALETTES[input.cardStyle];
  const body = side === "front" ? front(input, palette) : back(input, palette);
  const stars =
    input.cardStyle === "starry-night"
      ? `<g fill="${palette.accent}">
          <circle cx="48" cy="48" r="2"/><circle cx="700" cy="70" r="2"/>
          <circle cx="80" cy="1000" r="1.6"/><circle cx="680" cy="990" r="2"/>
        </g>`
      : "";
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="750" height="1050" viewBox="0 0 750 1050">
  <rect width="750" height="1050" fill="${palette.bg}"/>
  <rect x="18" y="18" width="714" height="1014" rx="36" fill="${palette.panel}" stroke="${palette.accent}" stroke-width="3"/>
  ${stars}
  ${body}
  ${input.watermark ? watermark(palette) : ""}
</svg>`;
}

function front(input: CardFaceInput, palette: Palette): string {
  const hero = getHero(input.heroId);
  const nameSize = input.childName.length > 16 ? 40 : input.childName.length > 12 ? 48 : 58;
  const art = input.artDataUrl
    ? `<image href="${input.artDataUrl}" x="0" y="0" width="678" height="560" preserveAspectRatio="xMidYMid slice"/>`
    : sceneMarkup(input.heroId);
  const photo =
    input.photoDataUrl && !input.likenessInArt
      ? `<circle cx="560" cy="470" r="78" fill="${palette.frame}" stroke="${palette.accent}" stroke-width="6"/>
         <clipPath id="photoClip"><circle cx="560" cy="470" r="70"/></clipPath>
         <image href="${input.photoDataUrl}" x="490" y="400" width="140" height="140" clip-path="url(#photoClip)" preserveAspectRatio="xMidYMid slice"/>`
      : "";
  return `
    <clipPath id="artClip"><rect x="36" y="36" width="678" height="560" rx="26"/></clipPath>
    <g clip-path="url(#artClip)">
      <g transform="translate(36 36)">${art}</g>
      ${photo}
    </g>
    <rect x="36" y="36" width="678" height="560" rx="26" fill="none" stroke="${palette.accent}" stroke-width="4"/>
    <text x="375" y="680" text-anchor="middle" font-family="DejaVu Serif" font-size="${nameSize}" font-weight="700" fill="${palette.ink}">${xmlEscape(input.childName)}</text>
    <text x="375" y="732" text-anchor="middle" font-family="DejaVu Sans" font-size="22" fill="${palette.accent}">${xmlEscape(hero.name)} · ${xmlEscape(hero.title)}</text>
    <text x="375" y="790" text-anchor="middle" font-family="DejaVu Sans" font-size="14" letter-spacing="3" fill="${palette.muted}">STORY STRENGTHS</text>
    ${stat(140, 860, "Faith", input.stats.faith, palette)}
    ${stat(310, 860, "Courage", input.stats.courage, palette)}
    ${stat(480, 860, "Kindness", input.stats.kindness, palette)}
    <text x="375" y="1000" text-anchor="middle" font-family="DejaVu Sans" font-size="14" fill="${palette.muted}">Bible Hero Cards</text>
  `;
}

function stat(x: number, y: number, label: string, value: number, palette: Palette): string {
  const pips = Array.from({ length: 5 }, (_, i) => {
    const filled = i < value;
    return `<circle cx="${x + i * 22}" cy="${y + 36}" r="7" fill="${filled ? palette.accent : "none"}" stroke="${palette.accent}" stroke-width="2"/>`;
  }).join("");
  return `
    <text x="${x + 44}" y="${y}" text-anchor="middle" font-family="DejaVu Sans" font-size="18" fill="${palette.ink}">${label}</text>
    <g>${pips}</g>
  `;
}

function back(input: CardFaceInput, palette: Palette): string {
  const hero = getHero(input.heroId);
  const verse = fitBlock(input.blessing.text, 460, 28);
  const blessing = fitBlock(input.blessing.blessing, 220, 24);
  const verseY = 250;
  const verseLines = verse.lines
    .map(
      (line, i) =>
        `<text x="80" y="${verseY + i * verse.line}" font-family="DejaVu Serif" font-size="${verse.size}" fill="${palette.ink}">${xmlEscape(line)}</text>`,
    )
    .join("");
  const blessY = verseY + verse.lines.length * verse.line + 78;
  const blessLines = blessing.lines
    .map(
      (line, i) =>
        `<text x="80" y="${blessY + i * blessing.line}" font-family="DejaVu Sans" font-size="${blessing.size}" fill="${palette.ink}">${xmlEscape(line)}</text>`,
    )
    .join("");
  return `
    <text x="80" y="110" font-family="DejaVu Sans" font-size="16" letter-spacing="3" fill="${palette.accent}">A BLESSING FOR</text>
    <text x="80" y="168" font-family="DejaVu Serif" font-size="48" font-weight="700" fill="${palette.ink}">${xmlEscape(input.childName)}</text>
    <text x="80" y="210" font-family="DejaVu Sans" font-size="18" fill="${palette.muted}">In the story of ${xmlEscape(hero.name)}</text>
    ${verseLines}
    <text x="80" y="${verseY + verse.lines.length * verse.line + 28}" font-family="DejaVu Sans" font-size="16" font-style="italic" fill="${palette.accent}">${xmlEscape(input.blessing.ref)} · King James Version</text>
    <line x1="80" y1="${blessY - 36}" x2="360" y2="${blessY - 36}" stroke="${palette.accent}" stroke-width="2"/>
    ${blessLines}
    <text x="80" y="990" font-family="DejaVu Sans" font-size="14" fill="${palette.muted}">The verse is scripture. The blessing is an original word for ${xmlEscape(input.childName)}.</text>
  `;
}

function fitBlock(text: string, maxHeight: number, startSize: number): { lines: string[]; size: number; line: number } {
  let size = startSize;
  let lines = wrapText(text, Math.max(18, Math.floor(620 / (size * 0.55))));
  let line = Math.round(size * 1.35);
  while (lines.length * line > maxHeight && size > 15) {
    size -= 1;
    line = Math.round(size * 1.35);
    lines = wrapText(text, Math.max(18, Math.floor(620 / (size * 0.55))));
  }
  return { lines, size, line };
}

function watermark(palette: Palette): string {
  const rows = Array.from({ length: 9 }, (_, row) => {
    const y = 80 + row * 120;
    return `<text x="20" y="${y}" font-family="DejaVu Sans" font-size="42" font-weight="700" fill="${palette.accent}">PREVIEW   PREVIEW   PREVIEW</text>`;
  }).join("");
  return `
    <g opacity="0.34" transform="rotate(-28 375 525)">${rows}</g>
    <rect x="120" y="470" width="510" height="64" rx="8" fill="${palette.bg}" opacity="0.82"/>
    <text x="375" y="512" text-anchor="middle" font-family="DejaVu Sans" font-size="28" font-weight="700" fill="${palette.accent}">PREVIEW · NOT FOR PRINT</text>
  `;
}
