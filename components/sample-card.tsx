export function SampleCard() {
  return (
    <figure className="sample" aria-label="Example card for a child named Anna">
      <svg viewBox="0 0 340 476" role="img">
        <title>Example card. Anna, Queen of Courage, like Esther.</title>
        <rect width="340" height="476" rx="22" fill="#fffaf3" />
        <rect x="10" y="10" width="320" height="456" rx="18" fill="none" stroke="#a68445" strokeWidth="2" />
        <clipPath id="sampleArt">
          <rect x="22" y="22" width="296" height="250" rx="14" />
        </clipPath>
        <g clipPath="url(#sampleArt)">
          <rect x="22" y="22" width="296" height="250" fill="#6d3a55" />
          <rect x="48" y="48" width="244" height="190" fill="#f3e6d0" />
          <path d="M70 90h200" stroke="#c4a15a" strokeWidth="4" />
          <path d="M110 90v120M230 90v120" stroke="#d7b56a" strokeWidth="5" />
          <path d="M145 150l25-36 25 36" fill="none" stroke="#c8962e" strokeWidth="5" />
        </g>
        <text x="170" y="312" textAnchor="middle" fontFamily="Georgia, serif" fontSize="32" fill="#3a271c">
          Anna
        </text>
        <text x="170" y="340" textAnchor="middle" fontFamily="Georgia, sans-serif" fontSize="13" fill="#8d3b3b">
          Esther · Queen of Courage
        </text>
        <text x="170" y="372" textAnchor="middle" fontSize="10" letterSpacing="2" fill="#6f5848">
          STORY STRENGTHS
        </text>
        <text x="78" y="400" textAnchor="middle" fontSize="12" fill="#3a271c">Faith</text>
        <text x="170" y="400" textAnchor="middle" fontSize="12" fill="#3a271c">Courage</text>
        <text x="262" y="400" textAnchor="middle" fontSize="12" fill="#3a271c">Kindness</text>
        <g fill="#8d3b3b">
          <circle cx="58" cy="418" r="4" /><circle cx="72" cy="418" r="4" /><circle cx="86" cy="418" r="4" /><circle cx="100" cy="418" r="4" />
          <circle cx="150" cy="418" r="4" /><circle cx="164" cy="418" r="4" /><circle cx="178" cy="418" r="4" /><circle cx="192" cy="418" r="4" /><circle cx="206" cy="418" r="4" />
          <circle cx="242" cy="418" r="4" /><circle cx="256" cy="418" r="4" /><circle cx="270" cy="418" r="4" />
        </g>
        <text x="170" y="452" textAnchor="middle" fontSize="11" fill="#6f5848">Example · not a real child</text>
      </svg>
    </figure>
  );
}
