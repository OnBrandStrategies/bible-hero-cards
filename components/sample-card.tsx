export function SampleCard() {
  return (
    <figure className="gift-deck" aria-label="Example card for a child named Anna, with the verse on the back">
      <div className="deck-front">
        <svg viewBox="0 0 340 476" role="img">
          <title>Example card. Anna, like Esther. Not a real child.</title>
          <rect width="340" height="476" fill="#f7f4ee" />
          <rect x="12" y="12" width="316" height="452" fill="none" stroke="#1c3554" strokeWidth="1.4" />
          <text x="28" y="40" fill="#1c3554" fontSize="11" fontFamily="var(--font-sans), sans-serif" letterSpacing="1.6">
            NO. 02 / 08
          </text>
          <text x="312" y="40" textAnchor="end" fill="#9a7433" fontSize="11" fontFamily="var(--font-sans), sans-serif" letterSpacing="1.4">
            GIFT
          </text>
          <rect x="28" y="54" width="284" height="236" fill="#1c3554" />
          <rect x="44" y="70" width="252" height="204" fill="#f3ead8" />
          <path d="M44 116h252" stroke="#c6a15a" strokeWidth="4" />
          <rect x="108" y="116" width="8" height="158" fill="#d7c29a" />
          <rect x="224" y="116" width="8" height="158" fill="#d7c29a" />
          <path d="M108 116c28-36 52-36 80 0M172 116c28-36 52-36 80 0" fill="none" stroke="#1c3554" strokeWidth="2.4" />
          <path d="M146 214h48v-6l-6-2 8-18 8 12 8-22 8 22 8-12 8 18-6 2v6z" fill="#e6c36a" stroke="#1c3554" strokeWidth="1.2" strokeLinejoin="round" />
          <text x="170" y="338" textAnchor="middle" fill="#121a2b" fontSize="44" fontFamily="var(--font-display), serif">
            Anna
          </text>
          <text x="170" y="364" textAnchor="middle" fill="#1c3554" fontSize="13" fontFamily="var(--font-sans), sans-serif">
            Esther · Queen of courage
          </text>
          <text x="86" y="408" textAnchor="middle" fill="#121a2b" fontSize="11" fontFamily="var(--font-sans), sans-serif">Faith</text>
          <text x="170" y="408" textAnchor="middle" fill="#121a2b" fontSize="11" fontFamily="var(--font-sans), sans-serif">Courage</text>
          <text x="254" y="408" textAnchor="middle" fill="#121a2b" fontSize="11" fontFamily="var(--font-sans), sans-serif">Kindness</text>
          <text x="170" y="448" textAnchor="middle" fill="#3c4658" fontSize="10" fontFamily="var(--font-sans), sans-serif">
            Example · not a real child
          </text>
        </svg>
      </div>
      <div className="deck-back">
        <p className="deck-kicker">On the back</p>
        <p className="deck-verse">The Jews had light, and gladness, and joy, and honour.</p>
        <p className="deck-ref">Esther 8:16 · King James Version</p>
      </div>
      <figcaption>The card they hold. The verse is printed on the back.</figcaption>
    </figure>
  );
}
