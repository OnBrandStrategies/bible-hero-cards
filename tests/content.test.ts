import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { acceptBlessing, templateBlessing } from "../lib/blessings.ts";
import { buildCardSvg } from "../lib/card/svg.ts";
import { HEROES, orderedVerses } from "../lib/heroes.ts";
import { cardPriceCents, physicalPriceCents, upsellPriceCents } from "../lib/pricing.ts";
import { storyStats } from "../lib/stats.ts";

describe("prices", () => {
  it("defaults and clamps the card pack to $19–$25", () => {
    assert.equal(cardPriceCents(undefined), 1900);
    assert.equal(cardPriceCents(""), 1900);
    assert.equal(cardPriceCents("1900"), 1900);
    assert.equal(cardPriceCents("2500"), 2500);
    assert.equal(cardPriceCents("100"), 1900);
    assert.equal(cardPriceCents("9000"), 2500);
  });

  it("defaults the upsell and the print stub", () => {
    assert.equal(upsellPriceCents(undefined), 900);
    assert.equal(upsellPriceCents("50"), 900);
    assert.equal(physicalPriceCents("1000"), 1200);
    assert.equal(physicalPriceCents("2000"), 1500);
    assert.equal(physicalPriceCents(undefined), 1400);
  });
});

describe("scripture catalog", () => {
  it("gives every hero eight checked verses and a free audio chapter", () => {
    for (const hero of Object.values(HEROES)) {
      assert.equal(hero.verses.length, 8);
      assert.equal(new Set(hero.verses.map((verse) => verse.ref)).size, 8);
      assert.match(hero.audioUrl, /^https:\/\/live\.bible\.is\/bible\/ENGKJV\//);
      const ordered = orderedVerses(hero, "3-5");
      assert.equal(ordered.length, 8);
      assert.equal(ordered[0], hero.verses[hero.youngIndex]);
      for (const verse of hero.verses) {
        assert.ok(verse.text.length > 10);
        assert.ok(verse.theme.length > 0);
        if (verse.full) {
          const norm = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
          assert.ok(norm(verse.full).includes(norm(verse.text)));
        }
      }
    }
  });
});

describe("blessings", () => {
  it("rejects a blessing that copies the verse", () => {
    const verse = "The LORD is my shepherd; I shall not want.";
    const copied = "Anna, The LORD is my shepherd; I shall not want today.";
    const fallback = templateBlessing("Anna", "David", "kindness", "care", "6-8", 0);
    assert.equal(acceptBlessing(copied, "Anna", verse, fallback), false);
    assert.equal(
      acceptBlessing("Anna, may you be kind and glad today, and remember you are loved.", "Anna", verse, fallback),
      true,
    );
  });
});

describe("stats", () => {
  it("stays between 3 and 5", () => {
    const stats = storyStats("ruth", ["kindness", "gentleness", "faith"]);
    for (const value of Object.values(stats)) {
      assert.ok(value >= 3 && value <= 5);
    }
  });
});

describe("watermark", () => {
  const input = {
    childName: "Anna",
    heroId: "esther" as const,
    cardStyle: "storybook" as const,
    stats: { faith: 4, courage: 4, kindness: 3 },
    blessing: {
      ref: "Esther 8:16",
      text: "The Jews had light, and gladness, and joy, and honour.",
      theme: "joy",
      blessing: "Anna, may you be glad today.",
    },
    likenessInArt: false,
  };

  it("burns the preview mark into the svg and leaves the paid card clean", () => {
    const preview = buildCardSvg("front", { ...input, watermark: true });
    const finalCard = buildCardSvg("front", { ...input, watermark: false });
    assert.match(preview, /PROOF/);
    assert.match(preview, /NO\. 02/);
    assert.doesNotMatch(finalCard, /PROOF/);
    assert.match(finalCard, /Anna/);
    assert.match(buildCardSvg("back", { ...input, watermark: false }), /Esther 8:16/);
    assert.doesNotMatch(buildCardSvg("back", { ...input, watermark: false }), /PROOF/);
  });
});
