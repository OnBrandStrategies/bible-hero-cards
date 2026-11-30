import { PrintNotLiveError, type PrintProvider } from "@/lib/print/types";

/** Stub. Wire the Prodigi API here when physical cards are approved. */
export class ProdigiPrintProvider implements PrintProvider {
  readonly id = "prodigi" as const;

  async createCardOrder(): Promise<never> {
    if (!process.env.PRODIGI_API_KEY) {
      throw new PrintNotLiveError("Prodigi");
    }
    throw new PrintNotLiveError("Prodigi");
  }
}
