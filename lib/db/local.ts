import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { CardRecord } from "@/lib/types";
import type { CardPatch, CardRepository } from "@/lib/db/types";

type FileShape = {
  cards: CardRecord[];
  events: Record<string, string>;
};

const filePath = path.join(process.cwd(), ".data", "cards.json");

let chain: Promise<unknown> = Promise.resolve();

function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = chain.then(fn, fn);
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function readAll(): Promise<FileShape> {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw) as FileShape;
  } catch {
    return { cards: [], events: {} };
  }
}

async function writeAll(data: FileShape): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify(data, null, 2));
}

export const localRepository: CardRepository = {
  insert(card) {
    return locked(async () => {
      const data = await readAll();
      data.cards.push(card);
      await writeAll(data);
    });
  },
  get(publicId) {
    return locked(async () => {
      const data = await readAll();
      return data.cards.find((card) => card.id === publicId && !card.deletedAt) ?? null;
    });
  },
  update(publicId, patch) {
    return locked(async () => {
      const data = await readAll();
      const card = data.cards.find((item) => item.id === publicId && !item.deletedAt);
      if (!card) return null;
      Object.assign(card, patch, { updatedAt: new Date().toISOString() });
      await writeAll(data);
      return card;
    });
  },
  listDueGifts(nowIso) {
    return locked(async () => {
      const data = await readAll();
      return data.cards.filter(
        (card) =>
          card.paid &&
          !card.deletedAt &&
          !card.giftSentAt &&
          card.deliveryStatus === "scheduled" &&
          Boolean(card.recipientEmail) &&
          Boolean(card.deliverAt) &&
          (card.deliverAt as string) <= nowIso,
      );
    });
  },
  listPendingReceipts() {
    return locked(async () => {
      const data = await readAll();
      return data.cards.filter(
        (card) => card.paid && !card.deletedAt && !card.receiptSentAt && Boolean(card.buyerEmail),
      );
    });
  },
  claimStripeEvent(eventId, eventType) {
    return locked(async () => {
      const data = await readAll();
      if (data.events[eventId]) return false;
      data.events[eventId] = eventType;
      await writeAll(data);
      return true;
    });
  },
};

export type { CardPatch };
