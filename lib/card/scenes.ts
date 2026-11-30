import type { HeroId } from "@/lib/types";

/** Built-in storybook scenes used when no model image is available. */
export function sceneMarkup(heroId: HeroId): string {
  switch (heroId) {
    case "david":
      return david();
    case "esther":
      return esther();
    case "daniel":
      return daniel();
    case "moses":
      return moses();
    case "ruth":
      return ruth();
    case "joseph":
      return joseph();
    case "deborah":
      return deborah();
    case "paul":
      return paul();
    default:
      return david();
  }
}

function david(): string {
  return `
    <rect width="640" height="520" fill="#9ec0dc"/>
    <circle cx="500" cy="84" r="42" fill="#f6d78a"/>
    <ellipse cx="180" cy="300" rx="210" ry="70" fill="#6f9a5c"/>
    <ellipse cx="430" cy="340" rx="250" ry="80" fill="#7eaa68"/>
    <rect y="390" width="640" height="130" fill="#8fb56f"/>
    <g fill="#f4f0e6">
      <ellipse cx="150" cy="400" rx="34" ry="22"/>
      <circle cx="124" cy="388" r="13"/>
      <ellipse cx="230" cy="424" rx="28" ry="18"/>
      <circle cx="210" cy="412" r="11"/>
      <ellipse cx="300" cy="408" rx="26" ry="16"/>
      <circle cx="282" cy="398" r="10"/>
    </g>
    <rect x="392" y="300" width="8" height="120" rx="3" fill="#8a5a32"/>
    <path d="M392 312c40-28 70-8 78 6" fill="none" stroke="#c4a06a" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="470" cy="430" rx="18" ry="12" fill="#d9d2c4"/>
    <ellipse cx="464" cy="426" rx="7" ry="4" fill="#f7f4ee"/>
  `;
}

function esther(): string {
  return `
    <rect width="640" height="520" fill="#6d3a55"/>
    <rect x="70" y="70" width="500" height="390" rx="8" fill="#f3e6d0"/>
    <path d="M70 150h500" stroke="#c4a15a" stroke-width="8"/>
    <path d="M180 150v310M460 150v310" stroke="#d7b56a" stroke-width="10"/>
    <path d="M180 150c40-70 80-70 120 0" fill="none" stroke="#b8873d" stroke-width="8"/>
    <path d="M340 150c40-70 80-70 120 0" fill="none" stroke="#b8873d" stroke-width="8"/>
    <g transform="translate(230 300)">
      <path d="M20 80 L48 28 L90 62 L120 16 L152 62 L194 28 L220 80 Z" fill="#e6c36a" stroke="#a67c2d" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="48" cy="28" r="7" fill="#f6e7b2"/>
      <circle cx="120" cy="16" r="8" fill="#f6e7b2"/>
      <circle cx="194" cy="28" r="7" fill="#f6e7b2"/>
    </g>
    <ellipse cx="140" cy="420" rx="36" ry="14" fill="#6e8f62"/>
    <ellipse cx="500" cy="420" rx="36" ry="14" fill="#6e8f62"/>
  `;
}

function daniel(): string {
  return `
    <rect width="640" height="520" fill="#243044"/>
    <circle cx="90" cy="70" r="3" fill="#f4e7c3"/>
    <circle cx="160" cy="110" r="2" fill="#f4e7c3"/>
    <circle cx="520" cy="60" r="2.5" fill="#f4e7c3"/>
    <circle cx="430" cy="120" r="2" fill="#f4e7c3"/>
    <rect x="230" y="40" width="180" height="220" rx="90" fill="#1b2436" stroke="#e6c98a" stroke-width="8"/>
    <circle cx="320" cy="250" r="18" fill="#f0c14d"/>
    <rect x="40" y="300" width="560" height="180" fill="#3d342c"/>
    <g fill="#c9a36a">
      <ellipse cx="150" cy="400" rx="70" ry="36"/>
      <circle cx="210" cy="378" r="28"/>
      <ellipse cx="490" cy="410" rx="64" ry="32"/>
      <circle cx="430" cy="390" r="26"/>
    </g>
    <circle cx="222" cy="372" r="3" fill="#3d342c"/>
    <circle cx="442" cy="384" r="3" fill="#3d342c"/>
  `;
}

function moses(): string {
  return `
    <rect width="640" height="520" fill="#d7b07a"/>
    <path d="M0 40c80 80 120 260 0 480" fill="#3f7ea8"/>
    <path d="M0 40c140 40 180 200 90 480" fill="#2f6e9c"/>
    <path d="M640 40c-80 80-120 260 0 480" fill="#3f7ea8"/>
    <path d="M640 40c-140 40-180 200-90 480" fill="#2f6e9c"/>
    <rect x="250" y="250" width="10" height="180" rx="4" fill="#8d5a32"/>
    <circle cx="320" cy="90" r="36" fill="#f6d48a"/>
    <path d="M210 430h220" stroke="#efe2c4" stroke-width="6" stroke-linecap="round"/>
  `;
}

function ruth(): string {
  return `
    <rect width="640" height="520" fill="#f0c27a"/>
    <circle cx="500" cy="90" r="48" fill="#f7e1a8"/>
    <rect y="250" width="640" height="270" fill="#e0a84a"/>
    <g stroke="#f6de9a" stroke-width="4">
      ${Array.from({ length: 12 }, (_, i) => {
        const x = 30 + i * 52;
        return `<path d="M${x} 470 C ${x + 8} 390, ${x - 6} 340, ${x + 4} 300"/>`;
      }).join("")}
    </g>
    <g transform="translate(270 330)">
      <path d="M20 80c20-50 40-70 50-90" stroke="#c9842a" stroke-width="6" fill="none"/>
      <ellipse cx="70" cy="20" rx="28" ry="12" fill="#f3d27a" transform="rotate(-20 70 20)"/>
      <ellipse cx="40" cy="40" rx="26" ry="11" fill="#e7c56a" transform="rotate(15 40 40)"/>
    </g>
  `;
}

function joseph(): string {
  return `
    <rect width="640" height="520" fill="#1e2a4a"/>
    <circle cx="80" cy="70" r="2" fill="#f6e7bc"/>
    <circle cx="140" cy="120" r="2.5" fill="#f6e7bc"/>
    <circle cx="540" cy="80" r="2" fill="#f6e7bc"/>
    <circle cx="480" cy="150" r="3" fill="#f6e7bc"/>
    <rect x="360" y="180" width="200" height="250" fill="#c4a574"/>
    <rect x="390" y="210" width="140" height="16" fill="#8d6a3e"/>
    <rect x="390" y="250" width="140" height="16" fill="#8d6a3e"/>
    <rect x="390" y="290" width="140" height="16" fill="#8d6a3e"/>
    <g transform="translate(70 250)">
      ${["#b23a48", "#e0a100", "#2f6f4e", "#315f9e", "#7a3e78"]
        .map((color, i) => `<rect x="${i * 28}" y="40" width="28" height="160" fill="${color}"/>`)
        .join("")}
      <path d="M0 40h140l-10 30H10z" fill="#f2e2c4"/>
    </g>
  `;
}

function deborah(): string {
  return `
    <rect width="640" height="520" fill="#f2d7a2"/>
    <rect y="360" width="640" height="160" fill="#7ea15d"/>
    <ellipse cx="120" cy="360" rx="140" ry="36" fill="#6d9454"/>
    <ellipse cx="500" cy="370" rx="160" ry="40" fill="#88b068"/>
    <rect x="300" y="180" width="22" height="210" rx="8" fill="#8a5b34"/>
    <ellipse cx="250" cy="200" rx="46" ry="18" fill="#2f6a3e" transform="rotate(-30 250 200)"/>
    <ellipse cx="372" cy="190" rx="50" ry="18" fill="#3e7d4a" transform="rotate(28 372 190)"/>
    <ellipse cx="300" cy="150" rx="40" ry="16" fill="#2a6238" transform="rotate(-8 300 150)"/>
    <ellipse cx="330" cy="230" rx="36" ry="14" fill="#4c8c55" transform="rotate(20 330 230)"/>
    <rect x="150" y="330" width="70" height="12" rx="4" fill="#c4a06a"/>
    <circle cx="520" cy="90" r="36" fill="#f6d78a"/>
  `;
}

function paul(): string {
  return `
    <rect width="640" height="520" fill="#1c2744"/>
    <path d="M0 520 C 180 300, 280 280, 640 80 L 640 520 Z" fill="#2c3c66"/>
    <path d="M80 460 C 220 360, 300 340, 560 220" fill="none" stroke="#cbb48a" stroke-width="10" stroke-linecap="round"/>
    <circle cx="500" cy="120" r="54" fill="#f3d48a" opacity="0.9"/>
    <circle cx="500" cy="120" r="80" fill="#f3d48a" opacity="0.18"/>
    <g transform="translate(120 250)">
      <rect x="0" y="20" width="90" height="120" rx="8" fill="#f4efe4"/>
      <rect x="18" y="0" width="54" height="150" rx="6" fill="#e7d7b8"/>
      <circle cx="45" cy="78" r="8" fill="#a68445"/>
    </g>
  `;
}
