import { LobPrintProvider } from "@/lib/print/lob";
import { ProdigiPrintProvider } from "@/lib/print/prodigi";
import type { PrintProvider } from "@/lib/print/types";

export function getPrintProvider(): PrintProvider {
  return process.env.PRINT_PROVIDER === "lob" ? new LobPrintProvider() : new ProdigiPrintProvider();
}

export { PrintNotLiveError } from "@/lib/print/types";
