import type { ReactNode } from "react";

export function SampleCard() {
  return (
    <figure className="sample-set" aria-label="Example cards for David, Esther, and Daniel. Not real children.">
      <div className="card-row">
        <Mini number="01" name="Eli" line="David · Courageous shepherd" scene={<DavidScene />} />
        <Mini number="02" name="Anna" line="Esther · Queen of courage" scene={<EstherScene />} />
        <Mini number="03" name="Noa" line="Daniel · Faithful among lions" scene={<DanielScene />} />
      </div>
      <figcaption>Examples of David, Esther, and Daniel. Not real children.</figcaption>
    </figure>
  );
}

function Mini({
  number,
  name,
  line,
  scene,
}: {
  number: string;
  name: string;
  line: string;
  scene: ReactNode;
}) {
  return (
    <div className="mini">
      <svg viewBox="0 0 340 476" role="img">
        <title>{`Example card for ${name}. ${line}. Not a real child.`}</title>
        <rect width="340" height="476" rx="28" fill="#fffdf8" />
        <rect x="10" y="10" width="320" height="456" rx="22" fill="none" stroke="#f0a202" strokeWidth="3" />
        <text x="28" y="42" fill="#e36a4a" fontSize="12" fontFamily="var(--font-sans), sans-serif" fontWeight="700">
          NO. {number}
        </text>
        <text x="312" y="42" textAnchor="end" fill="#2f9ed8" fontSize="12" fontFamily="var(--font-sans), sans-serif" fontWeight="700">
          HERO
        </text>
        {scene}
        <text x="170" y="360" textAnchor="middle" fill="#243044" fontSize="40" fontFamily="var(--font-display), serif">
          {name}
        </text>
        <text x="170" y="388" textAnchor="middle" fill="#e36a4a" fontSize="13" fontFamily="var(--font-sans), sans-serif" fontWeight="700">
          {line}
        </text>
        <text x="170" y="444" textAnchor="middle" fill="#4d5b6e" fontSize="11" fontFamily="var(--font-sans), sans-serif">
          Example · not a real child
        </text>
      </svg>
    </div>
  );
}

function DavidScene() {
  return (
    <g>
      <rect x="24" y="58" width="292" height="250" rx="16" fill="#8ec8ef" />
      <circle cx="250" cy="96" r="26" fill="#ffd15c" />
      <ellipse cx="110" cy="210" rx="120" ry="48" fill="#7db86a" />
      <ellipse cx="230" cy="230" rx="120" ry="42" fill="#69a85a" />
      <rect x="24" y="248" width="292" height="60" fill="#8fbe72" />
      <g fill="#fffdf8">
        <ellipse cx="78" cy="228" rx="26" ry="16" />
        <circle cx="58" cy="216" r="10" />
        <ellipse cx="128" cy="244" rx="22" ry="14" />
        <circle cx="112" cy="234" r="8" />
        <ellipse cx="176" cy="236" rx="20" ry="12" />
        <circle cx="162" cy="226" r="8" />
      </g>
      <rect x="214" y="168" width="7" height="78" rx="3" fill="#8a5a32" />
      <path d="M221 180c28-18 48-4 54 8" fill="none" stroke="#e6c36a" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="262" cy="268" rx="14" ry="9" fill="#d9d3c6" />
    </g>
  );
}

function EstherScene() {
  return (
    <g>
      <rect x="24" y="58" width="292" height="250" rx="16" fill="#7a3044" />
      <rect x="44" y="78" width="252" height="210" rx="8" fill="#f8edd8" />
      <path d="M44 128h252" stroke="#e6c36a" strokeWidth="8" />
      <path d="M100 128v160M240 128v160" stroke="#f0d48a" strokeWidth="10" />
      <path d="M100 128c28-40 56-40 84 0M156 128c28-40 56-40 84 0" fill="none" stroke="#a56b24" strokeWidth="4" />
      <ellipse cx="170" cy="250" rx="34" ry="12" fill="#6e8f62" />
      <path d="M138 246h64v-8l-8-3 12-24 10 16 10-28 10 28 10-16 12 24-8 3v8z" fill="#f0a202" stroke="#8d6a32" strokeWidth="1.4" strokeLinejoin="round" />
      <ellipse cx="70" cy="262" rx="16" ry="7" fill="#5f7d52" />
      <ellipse cx="270" cy="262" rx="16" ry="7" fill="#5f7d52" />
    </g>
  );
}

function DanielScene() {
  return (
    <g>
      <rect x="24" y="58" width="292" height="250" rx="16" fill="#243044" />
      <circle cx="60" cy="86" r="2" fill="#fff4cc" />
      <circle cx="110" cy="110" r="1.6" fill="#fff4cc" />
      <circle cx="250" cy="80" r="2" fill="#fff4cc" />
      <circle cx="210" cy="120" r="1.5" fill="#fff4cc" />
      <rect x="118" y="70" width="104" height="120" rx="52" fill="#1b2436" stroke="#e6c36a" strokeWidth="6" />
      <circle cx="170" cy="176" r="12" fill="#f0a202" />
      <rect x="24" y="210" width="292" height="98" fill="#3d342c" />
      <g fill="#e0b15c">
        <ellipse cx="100" cy="262" rx="46" ry="22" />
        <circle cx="140" cy="246" r="16" />
        <ellipse cx="236" cy="268" rx="42" ry="20" />
        <circle cx="200" cy="254" r="15" />
      </g>
      <circle cx="148" cy="244" r="1.4" fill="#243044" />
      <circle cx="206" cy="252" r="1.4" fill="#243044" />
    </g>
  );
}
