export const AGE_RANGES = ["3-5", "6-8", "9-12", "13+"] as const;
export const VIRTUES = [
  "courage",
  "kindness",
  "faith",
  "wisdom",
  "gentleness",
  "hope",
] as const;
export const CARD_STYLES = [
  "storybook",
  "stained-glass",
  "parchment",
  "starry-night",
] as const;
export const HERO_IDS = [
  "david",
  "esther",
  "daniel",
  "moses",
  "ruth",
  "joseph",
  "deborah",
  "paul",
] as const;

export type AgeRange = (typeof AGE_RANGES)[number];
export type Virtue = (typeof VIRTUES)[number];
export type CardStyle = (typeof CARD_STYLES)[number];
export type HeroId = (typeof HERO_IDS)[number];

export type StoryStats = {
  faith: number;
  courage: number;
  kindness: number;
};

export type VerseBlessing = {
  ref: string;
  text: string;
  theme: string;
  blessing: string;
};

export type DeliveryStatus = "draft" | "scheduled" | "sent";

export type CardRecord = {
  id: string;
  deletionToken: string;
  childName: string;
  ageRange: AgeRange;
  heroId: HeroId;
  virtues: Virtue[];
  cardStyle: CardStyle;
  photoPath: string | null;
  artPath: string | null;
  likenessInArt: boolean;
  buyerEmail: string | null;
  recipientEmail: string | null;
  giftNote: string | null;
  deliverAt: string | null;
  deliveryStatus: DeliveryStatus;
  blessings: VerseBlessing[];
  stats: StoryStats;
  paid: boolean;
  upsellPaid: boolean;
  stripeSessionId: string | null;
  stripePaymentIntentId: string | null;
  upsellSessionId: string | null;
  giftSentAt: string | null;
  receiptSentAt: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type PublicCard = {
  id: string;
  childName: string;
  ageRange: AgeRange;
  heroId: HeroId;
  heroName: string;
  heroTitle: string;
  virtues: Virtue[];
  cardStyle: CardStyle;
  stats: StoryStats;
  blessings: VerseBlessing[];
  paid: boolean;
  upsellPaid: boolean;
  audioUrl: string;
  audioLabel: string;
  audioTitle: string;
  deliveryStatus: DeliveryStatus;
};

export const VIRTUE_LABELS: Record<Virtue, string> = {
  courage: "Courage",
  kindness: "Kindness",
  faith: "Faith",
  wisdom: "Wisdom",
  gentleness: "Gentleness",
  hope: "Hope",
};

export const STYLE_LABELS: Record<CardStyle, { name: string; note: string }> = {
  storybook: { name: "Storybook", note: "Warm painted light" },
  "stained-glass": { name: "Stained glass", note: "Jewel tones and gold" },
  parchment: { name: "Parchment", note: "Olive ink on cream" },
  "starry-night": { name: "Starry night", note: "Deep blue and gold" },
};

export const AGE_LABELS: Record<AgeRange, string> = {
  "3-5": "Ages 3–5",
  "6-8": "Ages 6–8",
  "9-12": "Ages 9–12",
  "13+": "Ages 13+",
};
