export type ArtRequest = {
  heroName: string;
  scenePrompt: string;
  childName: string;
  ageRange: string;
  styleName: string;
  photo?: { bytes: Buffer; mime: string };
};

export type BlessingRequest = {
  childName: string;
  ageRange: string;
  heroName: string;
  virtues: string[];
  themes: string[];
};

export interface StoryProvider {
  readonly id: "gemini" | "mock";
  generateArt(input: ArtRequest): Promise<{ bytes: Buffer; likeness: boolean } | null>;
  writeBlessings(input: BlessingRequest): Promise<string[] | null>;
}
