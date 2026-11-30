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
    <div className="card-stage">
      <div className={paid ? "stage foil" : "stage"}>
        <button
          type="button"
          className={`flipper${flipped ? " is-flipped" : ""}`}
          onClick={() => setFlipped((value) => !value)}
          aria-label={flipped ? `Show the front of ${name}'s card` : `Show the blessing on the back`}
        >
          <span className="face front">
            <img src={frontSrc} alt={`${name}'s Bible hero card`} />
          </span>
          <span className="face back">
            <img src={backSrc} alt={`The verse and blessing for ${name}`} />
          </span>
        </button>
      </div>
      <p className="small muted">Tap the card to turn it over.</p>
    </div>
  );
}
