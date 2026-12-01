import { PrintNotLiveError, type PrintProvider } from "@/lib/print/types";

/** Stub. Wire the Lob API here when physical cards are approved. */
export class LobPrintProvider implements PrintProvider {
  readonly id = "lob" as const;

  async createCardOrder(): Promise<never> {
    if (!process.env.LOB_API_KEY) {
      throw new PrintNotLiveError("Lob");
    }
    throw new PrintNotLiveError("Lob");
  }
}
