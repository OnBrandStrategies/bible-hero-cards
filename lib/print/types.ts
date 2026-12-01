export type PrintAddress = {
  name: string;
  line1: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

export type PrintOrderInput = {
  cardId: string;
  assetPath: string;
  shipTo: PrintAddress;
};

export interface PrintProvider {
  readonly id: "prodigi" | "lob";
  createCardOrder(input: PrintOrderInput): Promise<{ providerOrderId: string; status: "stub" }>;
}

export class PrintNotLiveError extends Error {
  constructor(provider: string) {
    super(`${provider} printing is not live. No order was sent and nothing was charged.`);
    this.name = "PrintNotLiveError";
  }
}
