"use client";

import { useState } from "react";

export function PrintStub({ cardId, priceLabel }: { cardId: string; priceLabel: string }) {
  const [message, setMessage] = useState<string | null>(null);
  return (
    <div className="panel stack">
      <h2 className="quiet-title">A printed card</h2>
      <p className="muted">A physical card would be {priceLabel}. Ordering is not live, and this button does not charge anyone.</p>
      <button
        className="btn secondary"
        type="button"
        onClick={async () => {
          const response = await fetch("/api/print", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: cardId }),
          });
          const payload = (await response.json()) as { error?: string };
          setMessage(payload.error ?? "Printing is not available.");
        }}
      >
        Request a print
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
