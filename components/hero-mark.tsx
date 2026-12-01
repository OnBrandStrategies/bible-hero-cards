import type { ReactNode } from "react";
import type { HeroId } from "@/lib/types";

/** Small original badges. Each one is a few shapes, not a copied illustration. */
export function HeroMark({ id }: { id: HeroId }) {
  return (
    <span className={`mark mark-${id}`} aria-hidden="true">
      <svg viewBox="0 0 32 32">{marks[id]}</svg>
    </span>
  );
}

const marks: Record<HeroId, ReactNode> = {
  david: (
    <>
      <circle cx="22" cy="9" r="4" fill="#f0a202" />
      <path d="M2 24c6-7 10-7 16 0 4 5 8 5 12-1v7H2z" fill="#3aaa6a" />
      <path d="M14 22c6-2 10 1 12 4" fill="none" stroke="#8a5a32" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="9" cy="20" rx="3.2" ry="2" fill="#f7f4ee" />
    </>
  ),
  esther: (
    <path
      d="M6 22h20v-2l-3-1 3-6 3 4 3-8 3 8 3-4 3 6-3 1v2z"
      fill="#f0a202"
      stroke="#c47b12"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  ),
  daniel: (
    <>
      <circle cx="8" cy="8" r="1.2" fill="#f0a202" />
      <circle cx="16" cy="6" r="1" fill="#f0a202" />
      <circle cx="24" cy="9" r="1.2" fill="#f0a202" />
      <ellipse cx="11" cy="22" rx="6" ry="3.5" fill="#e0b15c" />
      <circle cx="16" cy="20" r="2.4" fill="#e0b15c" />
      <ellipse cx="22" cy="23" rx="5" ry="3" fill="#c4923e" />
      <circle cx="26" cy="21" r="2.1" fill="#c4923e" />
    </>
  ),
  moses: (
    <>
      <path d="M16 6v16" stroke="#8a5a32" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 24c3 2 5 2 8 0s5-2 8 0 5 2 8 0" fill="none" stroke="#2f9ed8" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  ruth: (
    <>
      <path d="M16 26V10" stroke="#c4923e" strokeWidth="1.6" />
      <ellipse cx="16" cy="10" rx="2" ry="3.5" fill="#e6c36a" />
      <ellipse cx="12" cy="14" rx="2" ry="3" fill="#e6c36a" transform="rotate(-20 12 14)" />
      <ellipse cx="20" cy="14" rx="2" ry="3" fill="#e6c36a" transform="rotate(20 20 14)" />
      <ellipse cx="11" cy="18" rx="1.8" ry="2.6" fill="#f0d48a" transform="rotate(-24 11 18)" />
      <ellipse cx="21" cy="18" rx="1.8" ry="2.6" fill="#f0d48a" transform="rotate(24 21 18)" />
    </>
  ),
  joseph: (
    <path d="M10 8h12l2 16H8z" fill="#2f9ed8" stroke="#f0a202" strokeWidth="2" />
  ),
  deborah: (
    <path
      d="M16 26c0-8 2-12 8-16-6 1-10 0-14-4 2 6 1 10-2 14 4-1 6 1 8 6z"
      fill="#3aaa6a"
    />
  ),
  paul: (
    <>
      <rect x="8" y="7" width="14" height="18" rx="2" fill="#fff8ee" stroke="#243044" strokeWidth="1.4" />
      <path d="M11 12h8M11 16h8M11 20h5" stroke="#243044" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
};
