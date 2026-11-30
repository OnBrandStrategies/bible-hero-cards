"use client";

import { useState } from "react";
import { track } from "@/components/pixel";
import type { PaymentMode } from "@/lib/config";

export function GiftForm({
  cardId,
  paid,
  priceLabel,
  payments,
}: {
  cardId: string;
  paid: boolean;
  priceLabel: string;
  payments: PaymentMode;
}) {
  const [buyerEmail, setBuyerEmail] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [giftNote, setGiftNote] = useState("");
  const [sendNow, setSendNow] = useState(true);
  const [deliverDate, setDeliverDate] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (paid) {
    return (
      <a className="btn full" href={`/card/${cardId}`}>
        Open the finished card
      </a>
    );
  }

  async function submit() {
    setBusy(true);
    setError(null);
    track("InitiateCheckout");
    try {
      const saved = await fetch(`/api/cards/${cardId}/gift`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ buyerEmail, recipientEmail, giftNote, sendNow, deliverDate: deliverDate || undefined }),
      });
      const savedBody = (await saved.json()) as { error?: string };
      if (!saved.ok) {
        setError(savedBody.error ?? "Check the gift details.");
        setBusy(false);
        return;
      }
      const checkout = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: cardId }),
      });
      const payload = (await checkout.json()) as { url?: string; error?: string };
      if (!checkout.ok || !payload.url) {
        setError(payload.error ?? "Could not start checkout.");
        setBusy(false);
        return;
      }
      window.location.href = payload.url;
    } catch {
      setError("Could not start checkout.");
      setBusy(false);
    }
  }

  return (
    <form
      className="stack"
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <label>
        Your email
        <input className="field" type="email" required value={buyerEmail} onChange={(event) => setBuyerEmail(event.target.value)} />
      </label>
      <label>
        Recipient email
        <input className="field" type="email" required value={recipientEmail} onChange={(event) => setRecipientEmail(event.target.value)} />
      </label>
      <p className="small muted">Sending it to yourself? Use the same address in both fields.</p>
      <label>
        A note for the email <span className="muted">(optional)</span>
        <textarea className="field" maxLength={280} value={giftNote} onChange={(event) => setGiftNote(event.target.value)} />
      </label>
      <div className="choices">
        <button type="button" className={`choice${sendNow ? " selected" : ""}`} onClick={() => setSendNow(true)}>
          Send the gift email now
        </button>
        <button type="button" className={`choice${!sendNow ? " selected" : ""}`} onClick={() => setSendNow(false)}>
          Choose a date
        </button>
      </div>
      {!sendNow && (
        <label>
          Delivery date
          <input className="field" type="date" required value={deliverDate} onChange={(event) => setDeliverDate(event.target.value)} />
        </label>
      )}
      {payments === "demo" && (
        <p className="banner">Demo checkout is on, so this sample order is marked paid without a charge. Add a Stripe test key before any real sale.</p>
      )}
      {payments === "unconfigured" && <p className="error">Payments are not configured on this server yet.</p>}
      {error && <p className="error">{error}</p>}
      <button className="btn full" type="submit" disabled={busy || payments === "unconfigured"}>
        {busy ? "Starting checkout…" : payments === "demo" ? `Continue in demo · ${priceLabel}` : `Checkout · ${priceLabel}`}
      </button>
      <p className="small muted">One payment. The card pack includes eight verse blessings and a printable PDF. Stripe test mode does not create a live charge.</p>
    </form>
  );
}
