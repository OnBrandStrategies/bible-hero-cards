import { timingSafeEqual } from "crypto";
import { cards } from "@/lib/db";
import { allAssetPaths } from "@/lib/paths";
import { deleteObject } from "@/lib/storage";

export async function deleteCardData(publicId: string, token: string): Promise<boolean> {
  const card = await cards().get(publicId);
  if (!card) return false;
  if (!safeEqual(card.deletionToken, token)) return false;
  await Promise.all(allAssetPaths(publicId).map((key) => deleteObject(key)));
  await cards().update(publicId, {
    childName: "Deleted",
    buyerEmail: null,
    recipientEmail: null,
    giftNote: null,
    photoPath: null,
    artPath: null,
    blessings: [],
    deletedAt: new Date().toISOString(),
    deliveryStatus: "sent",
  });
  return true;
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}
