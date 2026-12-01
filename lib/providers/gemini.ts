import type { ArtRequest, BlessingRequest, StoryProvider } from "@/lib/providers/types";

const TEXT_MODEL = process.env.GEMINI_TEXT_MODEL || "gemini-2.5-flash";
const IMAGE_MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";

/**
 * Gemini-backed art and blessings. Swap this class, or the model env vars,
 * without changing the rest of the app. Verses are never requested from the model.
 */
export class GeminiStoryProvider implements StoryProvider {
  readonly id = "gemini" as const;

  async generateArt(input: ArtRequest): Promise<{ bytes: Buffer; likeness: boolean } | null> {
    const likeness = Boolean(input.photo);
    const prompt = [
      "Paint one reverent children's storybook illustration.",
      `Scene: ${input.scenePrompt}.`,
      `Mood: ${input.styleName}. Warm light, modest clothing, peaceful, no violence, no blood, no weapons in use, no scary faces.`,
      "Do not include any words, letters, signatures, or watermarks.",
      "Vertical composition, about 3:4.",
      likeness
        ? "A parent supplied a photo only as a likeness reference. Paint that child as the young hero in the scene, fully and modestly clothed, in non-photorealistic gouache. Keep the face kind and the scene peaceful."
        : "No modern clothing. Figures, if any, wear simple ancient-style robes.",
    ].join(" ");

    try {
      const parts: Record<string, unknown>[] = [{ text: prompt }];
      if (input.photo) {
        parts.push({
          inline_data: {
            mime_type: input.photo.mime,
            data: input.photo.bytes.toString("base64"),
          },
        });
      }
      const json = await generate(IMAGE_MODEL, {
        contents: [{ role: "user", parts }],
        generationConfig: { responseModalities: ["IMAGE"] },
      });
      const bytes = firstImage(json);
      if (!bytes) return null;
      return { bytes, likeness };
    } catch (error) {
      console.error("Gemini image generation failed:", error instanceof Error ? error.message : "error");
      return null;
    }
  }

  async writeBlessings(input: BlessingRequest): Promise<string[] | null> {
    const prompt = [
      "Write short original blessings for a children's Bible hero keepsake.",
      `Child's name: ${input.childName}`,
      `Age range: ${input.ageRange}`,
      `Bible hero, for theme only: ${input.heroName}`,
      `Virtues the family chose: ${input.virtues.join(", ")}`,
      `Write exactly 8 blessings, in this theme order: ${input.themes.map((theme, i) => `${i + 1}. ${theme}`).join(" ")}`,
      "Rules:",
      "- Original prose only. Do not quote, translate, or imitate scripture. No King James phrasing.",
      "- Do not speak as God. Do not say 'Thus saith the Lord' or claim a new revelation.",
      "- Warm, simple, and kind. No violence, shame, or fear.",
      input.ageRange === "3-5" || input.ageRange === "6-8"
        ? "- Use short words a young child can hear read aloud."
        : "- Two sentences at most.",
      "- Under 240 characters each.",
      `- Use the name ${input.childName} in every blessing.`,
      'Return JSON only: {"blessings":["..."]} with exactly 8 strings.',
    ].join("\n");

    try {
      const json = await generate(TEXT_MODEL, {
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, responseMimeType: "application/json" },
      });
      const text = firstText(json);
      if (!text) return null;
      const parsed = JSON.parse(stripFence(text)) as { blessings?: unknown };
      if (!Array.isArray(parsed.blessings)) return null;
      const lines = parsed.blessings.filter((item): item is string => typeof item === "string");
      return lines.length > 0 ? lines : null;
    } catch (error) {
      console.error("Gemini blessing generation failed:", error instanceof Error ? error.message : "error");
      return null;
    }
  }
}

async function generate(model: string, body: unknown): Promise<unknown> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("Missing Gemini API key");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 28_000);
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": key,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      },
    );
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Gemini ${response.status}: ${detail.slice(0, 240)}`);
    }
    return response.json();
  } finally {
    clearTimeout(timer);
  }
}

function firstImage(payload: unknown): Buffer | null {
  const parts = partsOf(payload);
  for (const part of parts) {
    const inline = (part.inlineData ?? part.inline_data) as
      | { data?: string }
      | undefined;
    if (inline?.data) return Buffer.from(inline.data, "base64");
  }
  return null;
}

function firstText(payload: unknown): string | null {
  const parts = partsOf(payload);
  const text = parts
    .map((part) => (typeof part.text === "string" ? part.text : ""))
    .join("")
    .trim();
  return text || null;
}

function partsOf(payload: unknown): Array<Record<string, unknown>> {
  const root = payload as {
    candidates?: Array<{ content?: { parts?: Array<Record<string, unknown>> } }>;
  };
  return root.candidates?.[0]?.content?.parts ?? [];
}

function stripFence(value: string): string {
  return value.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
}
