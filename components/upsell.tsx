"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { track } from "@/components/pixel";

export function UpsellActions({
  cardId,
  paid,
  upsellPaid,
  priceLabel,
  sessionId,
  demo,
  cardPriceCents,
}: {
  cardId: string;
  paid: boolean;
  upsellPaid: boolean;
  priceLabel: string;
  sessionId?: string;
  demo: boolean;
  cardPriceCents: number;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!sessionId) return;
    let stopped = false;
    fetch("/api/checkout/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    }).finally(() => {
      if (!stopped) router.refresh();
    });
    return () => {
      stopped = true;
    };
  }, [sessionId, router]);

  useEffect(() => {
    if (!paid) return;
    const key = `purchase-${cardId}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    track("Purchase", { value: cardPriceCents / 100, currency: "USD" });
  }, [paid, cardId, cardPriceCents]);

  async function buy() {
    setBusy(true);
    setError(null);
    track("InitiateCheckout", { content_name: "story bundle" });
    const response = await fetch("/api/checkout/upsell", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: cardId }),
    });
    const payload = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !payload.url) {
      setError(payload.error ?? "Could not start checkout.");
      setBusy(false);
      return;
    }
    window.location.href = payload.url;
  }

  if (!paid) {
    return <p>Finishing the payment… this page will update in a moment.</p>;
  }

  return (
    <div className="stack">
      {demo && <p className="banner">Demo mode marked the card paid without a Stripe charge.</p>}
      {!upsellPaid && (
        <>
          <button className="btn full" type="button" disabled={busy} onClick={() => void buy()}>
            {busy ? "Starting checkout…" : `Add the bundle · ${priceLabel}`}
          </button>
          <a className="btn secondary full" href={`/card/${cardId}`}>
            No thanks — open the card
          </a>
        </>
      )}
      {upsellPaid && (
        <a className="btn full" href={`/card/${cardId}`}>
          Open the card and the bundle
        </a>
      )}
      {error && <p className="error">{error}</p>}
    </div>
  );
}
