/** Card pack is sold once, in cents. Default $19. Values outside $19–$25 are clamped. */
export function cardPriceCents(raw: string | undefined = process.env.CARD_PRICE_CENTS): number {
  return clampCents(raw, 1900, 1900, 2500);
}

/** Comic, coloring sheet, and poster. Default $9. */
export function upsellPriceCents(
  raw: string | undefined = process.env.UPSELL_PRICE_CENTS,
): number {
  const parsed = parseCents(raw);
  if (parsed === null || parsed < 100 || parsed > 5000) return 900;
  return parsed;
}

/** Printed card stub. Default $14, clamped to $12–$15. Not charged. */
export function physicalPriceCents(
  raw: string | undefined = process.env.PHYSICAL_CARD_PRICE_CENTS,
): number {
  return clampCents(raw, 1400, 1200, 1500);
}

export function formatMoney(cents: number): string {
  const hasCents = cents % 100 !== 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(cents / 100);
}

function parseCents(raw: string | undefined): number | null {
  if (raw === undefined || raw.trim() === "") return null;
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  return Math.round(n);
}

function clampCents(raw: string | undefined, fallback: number, min: number, max: number): number {
  const parsed = parseCents(raw);
  if (parsed === null) return fallback;
  return Math.min(max, Math.max(min, parsed));
}
