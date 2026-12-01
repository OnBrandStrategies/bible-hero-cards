import { geminiConfigured } from "@/lib/config";
import { GeminiStoryProvider } from "@/lib/providers/gemini";
import { MockStoryProvider } from "@/lib/providers/mock";
import type { StoryProvider } from "@/lib/providers/types";

export function getStoryProvider(): StoryProvider {
  return geminiConfigured() ? new GeminiStoryProvider() : new MockStoryProvider();
}

export type { StoryProvider } from "@/lib/providers/types";
