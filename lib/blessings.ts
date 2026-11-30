import type { Hero } from "@/lib/heroes";
import { orderedVerses } from "@/lib/heroes";
import { copiesVerse } from "@/lib/text";
import type { AgeRange, VerseBlessing, Virtue } from "@/lib/types";
import { VIRTUE_LABELS } from "@/lib/types";

const BANNED = ["thus saith", "i am the lord", "god told me", "new revelation", "the lord saith"];

/**
 * Original blessings. These are not scripture. If a model quotes a verse,
 * that line is replaced with a template.
 */
export function templateBlessing(
  name: string,
  heroName: string,
  virtue: string,
  theme: string,
  age: AgeRange,
  index: number,
): string {
  const young = age === "3-5" || age === "6-8";
  if (young) {
    const lines = [
      `${name}, God loves you. May the story of ${heroName} help you grow in ${virtue}.`,
      `${name}, you are a gift. May ${heroName}'s story teach you ${virtue}.`,
      `${name}, may you be glad today. God is with you, just as he was with ${heroName}.`,
      `${name}, may ${theme} remind you to be full of ${virtue}. God loves you.`,
    ];
    return lines[index % lines.length];
  }
  const lines = [
    `${name}, may the story of ${heroName} stay near you. Walk in ${virtue} today, and remember that God is with you.`,
    `${name}, when you think of ${heroName}, remember ${theme}. May God grow ${virtue} in you.`,
    `${name}, you are loved. May ${heroName}'s story give you ${virtue} for the day ahead.`,
    `${name}, may ${theme} become part of your own story. God is with you as you practice ${virtue}.`,
  ];
  return lines[index % lines.length];
}

export function buildBlessings(input: {
  hero: Hero;
  childName: string;
  ageRange: AgeRange;
  virtues: Virtue[];
  generated: string[] | null;
}): VerseBlessing[] {
  const verses = orderedVerses(input.hero, input.ageRange);
  const virtue = VIRTUE_LABELS[input.virtues[0]].toLowerCase();
  return verses.map((verse, index) => {
    const fallback = templateBlessing(
      input.childName,
      input.hero.name,
      virtue,
      verse.theme,
      input.ageRange,
      index,
    );
    const candidate = input.generated?.[index]?.trim() ?? "";
    return {
      ref: verse.ref,
      text: verse.text,
      theme: verse.theme,
      blessing: acceptBlessing(candidate, input.childName, verse.text, fallback)
        ? cleanup(candidate)
        : fallback,
    };
  });
}

export function acceptBlessing(
  candidate: string,
  childName: string,
  verseText: string,
  fallback: string,
): boolean {
  if (!candidate) return false;
  const clean = cleanup(candidate);
  if (clean.length < 20 || clean.length > 320) return false;
  if (!clean.toLowerCase().includes(childName.toLowerCase())) return false;
  const lower = clean.toLowerCase();
  if (BANNED.some((phrase) => lower.includes(phrase))) return false;
  if (copiesVerse(clean, verseText)) return false;
  if (copiesVerse(clean, fallback)) return false;
  if (/[<>]/.test(clean)) return false;
  return true;
}

function cleanup(value: string): string {
  return value.replace(/\s+/g, " ").replace(/^["']|["']$/g, "").trim();
}
