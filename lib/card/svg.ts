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

const NUMBERS: Record<HeroId, string> = {
  david: "01",
  esther: "02",
  daniel: "03",
  moses: "04",
  ruth: "05",
  joseph: "06",
  deborah: "07",
  paul: "08",
};

const DISPLAY = "Fraunces Display";
const TEXT = "Fraunces";
const SANS = "Source Sans 3";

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
  <rect x="14" y="14" width="722" height="1022" rx="6" fill="${palette.panel}"/>
  <rect x="22" y="22" width="706" height="1006" rx="2" fill="none" stroke="${palette.accent}" stroke-width="2.2"/>
  <rect x="30" y="30" width="690" height="990" rx="1" fill="none" stroke="${palette.accent}" stroke-width="0.7"/>
  ${corners(palette.accent)}
  ${stars}
  ${body}
  ${input.watermark ? watermark(palette) : ""}
</svg>`;
}

function corners(color: string): string {
  const mark = (x: number, y: number) =>
    `<path d="M${x} ${y - 7} L${x + 6} ${y} L${x} ${y + 7} L${x - 6} ${y} Z" fill="${color}"/>`;
  return `<g>${mark(46, 46)}${mark(704, 46)}${mark(46, 1004)}${mark(704, 1004)}</g>`;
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
  const number = NUMBERS[input.heroId];
  return `
    <text x="52" y="68" font-family="${SANS}" font-size="15" letter-spacing="2" fill="${palette.accent}">NO. ${number} / 08</text>
    <text x="698" y="68" text-anchor="end" font-family="${SANS}" font-size="15" letter-spacing="2" fill="${palette.muted}">HEIRLOOM</text>
    <clipPath id="artClip"><rect x="48" y="84" width="654" height="520"/></clipPath>
    <g clip-path="url(#artClip)">
      <g transform="translate(48 84)">${art}</g>
      ${photo}
    </g>
    <rect x="48" y="84" width="654" height="520" fill="none" stroke="${palette.accent}" stroke-width="1.4"/>
    <text x="375" y="668" text-anchor="middle" font-family="${DISPLAY}" font-size="${nameSize}" fill="${palette.ink}">${xmlEscape(input.childName)}</text>
    <text x="375" y="708" text-anchor="middle" font-family="${SANS}" font-size="20" fill="${palette.accent}">${xmlEscape(hero.name)} · ${xmlEscape(hero.title)}</text>
    <text x="375" y="758" text-anchor="middle" font-family="${SANS}" font-size="13" letter-spacing="3" fill="${palette.muted}">MARKS OF THE STORY</text>
    ${stat(150, 820, "Faith", input.stats.faith, palette)}
    ${stat(315, 820, "Courage", input.stats.courage, palette)}
    ${stat(480, 820, "Kindness", input.stats.kindness, palette)}
    <text x="375" y="990" text-anchor="middle" font-family="${SANS}" font-size="13" letter-spacing="1.5" fill="${palette.muted}">BIBLE HERO CARDS</text>
  `;
}

function stat(x: number, y: number, label: string, value: number, palette: Palette): string {
  const pips = Array.from({ length: 5 }, (_, i) => {
    const filled = i < value;
    return `<rect x="${x + i * 20}" y="${y + 28}" width="11" height="11" fill="${filled ? palette.accent : "none"}" stroke="${palette.accent}" stroke-width="1.4"/>`;
  }).join("");
  return `
    <text x="${x + 46}" y="${y}" text-anchor="middle" font-family="${SANS}" font-size="16" fill="${palette.ink}">${label}</text>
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
        `<text x="72" y="${verseY + i * verse.line}" font-family="${TEXT}" font-size="${verse.size}" fill="${palette.ink}">${xmlEscape(line)}</text>`,
    )
    .join("");
  const blessY = verseY + verse.lines.length * verse.line + 78;
  const blessLines = blessing.lines
    .map(
      (line, i) =>
        `<text x="72" y="${blessY + i * blessing.line}" font-family="${SANS}" font-size="${blessing.size}" fill="${palette.ink}">${xmlEscape(line)}</text>`,
    )
    .join("");
  return `
    <text x="72" y="92" font-family="${SANS}" font-size="14" letter-spacing="3" fill="${palette.accent}">A BLESSING FOR</text>
    <text x="72" y="154" font-family="${DISPLAY}" font-size="52" fill="${palette.ink}">${xmlEscape(input.childName)}</text>
    <text x="72" y="192" font-family="${SANS}" font-size="18" fill="${palette.muted}">In the story of ${xmlEscape(hero.name)} · No. ${NUMBERS[input.heroId]}</text>
    ${verseLines}
    <text x="72" y="${verseY + verse.lines.length * verse.line + 28}" font-family="${TEXT}" font-style="italic" font-size="16" fill="${palette.accent}">${xmlEscape(input.blessing.ref)} · King James Version</text>
    <line x1="72" y1="${blessY - 36}" x2="280" y2="${blessY - 36}" stroke="${palette.accent}" stroke-width="1"/>
    ${blessLines}
    <text x="72" y="990" font-family="${SANS}" font-size="13" fill="${palette.muted}">The verse is scripture. The line under it is a blessing, not a verse.</text>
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
  return `
    <g opacity="0.28" fill="${palette.accent}" font-family="${DISPLAY}">
      <text x="40" y="430" font-size="84" transform="rotate(-22 375 520)">PROOF</text>
      <text x="80" y="760" font-size="84" transform="rotate(-22 375 780)">PROOF</text>
    </g>
    <g transform="translate(560 250)">
      <circle r="62" fill="${palette.panel}" fill-opacity="0.88" stroke="${palette.accent}" stroke-width="3"/>
      <circle r="52" fill="none" stroke="${palette.accent}" stroke-width="1"/>
      <text y="-6" text-anchor="middle" font-family="${DISPLAY}" font-size="20" fill="${palette.accent}">PROOF</text>
      <text y="16" text-anchor="middle" font-family="${SANS}" font-size="9" letter-spacing="1.4" fill="${palette.accent}">NOT FOR PRINT</text>
    </g>
  `;
}
