import { publicConfig } from "@/lib/config";
import { formatMoney } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export function GET() {
  const config = publicConfig();
  return Response.json({
    ...config,
    cardPrice: formatMoney(config.cardPriceCents),
    upsellPrice: formatMoney(config.upsellPriceCents),
    physicalPrice: formatMoney(config.physicalPriceCents),
  });
}
