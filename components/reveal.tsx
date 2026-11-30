"use client";

import { useState } from "react";

export function Reveal({
  name,
  paid,
  frontSrc,
  backSrc,
}: {
  name: string;
  paid: boolean;
  frontSrc: string;
  backSrc: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={paid ? "reveal-enter card-stage" : "card-stage"}>
      <button
        type="button"
        className={`card-turn${flipped ? " is-flipped" : ""}`}
        onClick={() => setFlipped((value) => !value)}
        aria-label={flipped ? `Show the front of ${name}'s card` : `Show the blessing on the back`}
      >
        <img
          src={flipped ? backSrc : frontSrc}
          alt={flipped ? `The verse and blessing for ${name}` : `${name}'s Bible hero card`}
        />
      </button>
      <p className="small muted">Tap the card to turn it over.</p>
    </div>
  );
}
