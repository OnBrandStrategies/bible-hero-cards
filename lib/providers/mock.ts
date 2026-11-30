import type { StoryProvider } from "@/lib/providers/types";

/** Used when GEMINI_API_KEY is absent so the app can be demoed. */
export class MockStoryProvider implements StoryProvider {
  readonly id = "mock" as const;

  async generateArt(): Promise<null> {
    return null;
  }

  async writeBlessings(): Promise<null> {
    return null;
  }
}
