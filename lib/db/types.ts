import type { CardRecord } from "@/lib/types";

export type CardPatch = Partial<Omit<CardRecord, "id" | "createdAt">>;

export interface CardRepository {
  insert(card: CardRecord): Promise<void>;
  get(publicId: string): Promise<CardRecord | null>;
  update(publicId: string, patch: CardPatch): Promise<CardRecord | null>;
  listDueGifts(nowIso: string): Promise<CardRecord[]>;
  listPendingReceipts(): Promise<CardRecord[]>;
  claimStripeEvent(eventId: string, eventType: string): Promise<boolean>;
}
