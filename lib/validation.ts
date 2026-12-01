import { z } from "zod";
import { AGE_RANGES, CARD_STYLES, HERO_IDS, VIRTUES } from "@/lib/types";

export const createCardSchema = z.object({
  childName: z
    .string()
    .trim()
    .min(1)
    .max(40)
    .regex(/^[\p{L}][\p{L}\s'.-]{0,39}$/u, "Use a first name with letters only."),
  ageRange: z.enum(AGE_RANGES),
  heroId: z.enum(HERO_IDS),
  virtues: z.array(z.enum(VIRTUES)).min(1).max(3),
  cardStyle: z.enum(CARD_STYLES),
  photoDataUrl: z.string().max(8_000_000).optional(),
});

const email = z.string().trim().toLowerCase().email().max(200);

export const giftSchema = z
  .object({
    buyerEmail: email,
    recipientEmail: email,
    giftNote: z.string().trim().max(280).optional().or(z.literal("")),
    sendNow: z.boolean(),
    deliverDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  })
  .superRefine((value, ctx) => {
    if (!value.sendNow && !value.deliverDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Choose a delivery date.",
        path: ["deliverDate"],
      });
    }
  });

export const deleteSchema = z.object({
  cardId: z.string().uuid(),
  token: z.string().uuid(),
});

export function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "local";
  return "local";
}
