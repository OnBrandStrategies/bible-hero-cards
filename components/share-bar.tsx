"use client";

import { useState } from "react";

export function ShareBar({ url, name }: { url: string; name: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const data = { title: `${name}'s Bible hero card`, url };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        /* fall through to copy */
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
  }
  return (
    <button className="btn secondary" type="button" onClick={() => void share()}>
      {copied ? "Link copied" : "Share the card"}
    </button>
  );
}
