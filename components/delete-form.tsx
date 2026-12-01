"use client";

import { useState } from "react";

export function DeleteForm({ cardId, token }: { cardId: string; token: string }) {
  const [id, setId] = useState(cardId);
  const [code, setCode] = useState(token);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setError(null);
    setMessage(null);
    const response = await fetch("/api/privacy/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardId: id.trim(), token: code.trim() }),
    });
    const payload = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(payload.error ?? "Could not delete that card.");
      setBusy(false);
      return;
    }
    setMessage("The photo, card files, and personal details for that card are deleted.");
    setBusy(false);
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
        Card id
        <input className="field" value={id} onChange={(event) => setId(event.target.value)} required />
      </label>
      <label>
        Deletion code
        <input className="field" value={code} onChange={(event) => setCode(event.target.value)} required />
      </label>
      <button className="btn" type="submit" disabled={busy}>
        {busy ? "Deleting…" : "Delete this card's data"}
      </button>
      {message && <p>{message}</p>}
      {error && <p className="error">{error}</p>}
    </form>
  );
}
