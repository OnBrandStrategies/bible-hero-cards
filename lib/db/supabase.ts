import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { CardRecord } from "@/lib/types";
import type { CardPatch, CardRepository } from "@/lib/db/types";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase is not configured.");
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

type Row = {
  public_id: string;
  deletion_token: string;
  child_name: string;
  age_range: CardRecord["ageRange"];
  hero_id: CardRecord["heroId"];
  virtues: CardRecord["virtues"];
  card_style: CardRecord["cardStyle"];
  photo_path: string | null;
  art_path: string | null;
  likeness_in_art: boolean;
  buyer_email: string | null;
  recipient_email: string | null;
  gift_note: string | null;
  deliver_at: string | null;
  delivery_status: CardRecord["deliveryStatus"];
  blessings: CardRecord["blessings"];
  stats: CardRecord["stats"];
  paid: boolean;
  upsell_paid: boolean;
  stripe_session_id: string | null;
  stripe_payment_intent_id: string | null;
  upsell_session_id: string | null;
  gift_sent_at: string | null;
  receipt_sent_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

function fromRow(row: Row): CardRecord {
  return {
    id: row.public_id,
    deletionToken: row.deletion_token,
    childName: row.child_name,
    ageRange: row.age_range,
    heroId: row.hero_id,
    virtues: row.virtues,
    cardStyle: row.card_style,
    photoPath: row.photo_path,
    artPath: row.art_path,
    likenessInArt: row.likeness_in_art,
    buyerEmail: row.buyer_email,
    recipientEmail: row.recipient_email,
    giftNote: row.gift_note,
    deliverAt: row.deliver_at,
    deliveryStatus: row.delivery_status,
    blessings: row.blessings ?? [],
    stats: row.stats,
    paid: row.paid,
    upsellPaid: row.upsell_paid,
    stripeSessionId: row.stripe_session_id,
    stripePaymentIntentId: row.stripe_payment_intent_id,
    upsellSessionId: row.upsell_session_id,
    giftSentAt: row.gift_sent_at,
    receiptSentAt: row.receipt_sent_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at,
  };
}

function toRow(card: CardRecord): Row {
  return {
    public_id: card.id,
    deletion_token: card.deletionToken,
    child_name: card.childName,
    age_range: card.ageRange,
    hero_id: card.heroId,
    virtues: card.virtues,
    card_style: card.cardStyle,
    photo_path: card.photoPath,
    art_path: card.artPath,
    likeness_in_art: card.likenessInArt,
    buyer_email: card.buyerEmail,
    recipient_email: card.recipientEmail,
    gift_note: card.giftNote,
    deliver_at: card.deliverAt,
    delivery_status: card.deliveryStatus,
    blessings: card.blessings,
    stats: card.stats,
    paid: card.paid,
    upsell_paid: card.upsellPaid,
    stripe_session_id: card.stripeSessionId,
    stripe_payment_intent_id: card.stripePaymentIntentId,
    upsell_session_id: card.upsellSessionId,
    gift_sent_at: card.giftSentAt,
    receipt_sent_at: card.receiptSentAt,
    created_at: card.createdAt,
    updated_at: card.updatedAt,
    deleted_at: card.deletedAt,
  };
}

function patchToRow(patch: CardPatch): Record<string, unknown> {
  const map: Record<keyof CardPatch, string> = {
    deletionToken: "deletion_token",
    childName: "child_name",
    ageRange: "age_range",
    heroId: "hero_id",
    virtues: "virtues",
    cardStyle: "card_style",
    photoPath: "photo_path",
    artPath: "art_path",
    likenessInArt: "likeness_in_art",
    buyerEmail: "buyer_email",
    recipientEmail: "recipient_email",
    giftNote: "gift_note",
    deliverAt: "deliver_at",
    deliveryStatus: "delivery_status",
    blessings: "blessings",
    stats: "stats",
    paid: "paid",
    upsellPaid: "upsell_paid",
    stripeSessionId: "stripe_session_id",
    stripePaymentIntentId: "stripe_payment_intent_id",
    upsellSessionId: "upsell_session_id",
    giftSentAt: "gift_sent_at",
    receiptSentAt: "receipt_sent_at",
    updatedAt: "updated_at",
    deletedAt: "deleted_at",
  };
  const row: Record<string, unknown> = { updated_at: new Date().toISOString() };
  for (const [key, column] of Object.entries(map) as [keyof CardPatch, string][]) {
    if (key in patch) row[column] = patch[key];
  }
  return row;
}

export const supabaseRepository: CardRepository = {
  async insert(card) {
    const { error } = await getSupabase().from("cards").insert(toRow(card));
    if (error) throw new Error(error.message);
  },
  async get(publicId) {
    const { data, error } = await getSupabase()
      .from("cards")
      .select("*")
      .eq("public_id", publicId)
      .is("deleted_at", null)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? fromRow(data as Row) : null;
  },
  async update(publicId, patch) {
    const { data, error } = await getSupabase()
      .from("cards")
      .update(patchToRow(patch))
      .eq("public_id", publicId)
      .is("deleted_at", null)
      .select("*")
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? fromRow(data as Row) : null;
  },
  async listDueGifts(nowIso) {
    const { data, error } = await getSupabase()
      .from("cards")
      .select("*")
      .eq("paid", true)
      .is("deleted_at", null)
      .is("gift_sent_at", null)
      .eq("delivery_status", "scheduled")
      .lte("deliver_at", nowIso);
    if (error) throw new Error(error.message);
    return (data as Row[]).map(fromRow);
  },
  async listPendingReceipts() {
    const { data, error } = await getSupabase()
      .from("cards")
      .select("*")
      .eq("paid", true)
      .is("deleted_at", null)
      .is("receipt_sent_at", null)
      .not("buyer_email", "is", null);
    if (error) throw new Error(error.message);
    return (data as Row[]).map(fromRow);
  },
  async claimStripeEvent(eventId, eventType) {
    const { error } = await getSupabase()
      .from("stripe_events")
      .insert({ id: eventId, event_type: eventType });
    if (!error) return true;
    if (error.code === "23505") return false;
    throw new Error(error.message);
  },
};
