import { getHero } from "@/lib/heroes";
import type { HeroId, StoryStats, Virtue } from "@/lib/types";

/**
 * Pips on the card are story strengths we celebrate, drawn from the hero
 * and the virtues a parent chose. They are not a grade of a child's faith.
 * Values stay between 3 and 5 so the card never scolds.
 */
export function storyStats(heroId: HeroId, virtues: Virtue[]): StoryStats {
  const base = { ...getHero(heroId).baseStats };
  for (const virtue of virtues) {
    if (virtue === "faith" || virtue === "hope" || virtue === "wisdom") {
      base.faith = Math.min(5, base.faith + 1);
    }
    if (virtue === "courage") base.courage = Math.min(5, base.courage + 1);
    if (virtue === "kindness" || virtue === "gentleness") {
      base.kindness = Math.min(5, base.kindness + 1);
    }
  }
  return {
    faith: clamp(base.faith),
    courage: clamp(base.courage),
    kindness: clamp(base.kindness),
  };
}

function clamp(n: number): number {
  return Math.min(5, Math.max(3, n));
}
