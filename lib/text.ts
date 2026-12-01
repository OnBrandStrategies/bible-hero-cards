export function xmlEscape(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function htmlEscape(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.length > 0 ? lines : [""];
}

export function wordsOf(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/** True when the blessing copies a 5-word run from a verse. */
export function copiesVerse(blessing: string, verse: string): boolean {
  const verseWords = wordsOf(verse);
  const blessingWords = wordsOf(blessing);
  if (verseWords.length < 5 || blessingWords.length < 5) return false;
  const phrases = new Set<string>();
  for (let i = 0; i <= verseWords.length - 5; i += 1) {
    phrases.add(verseWords.slice(i, i + 5).join(" "));
  }
  for (let i = 0; i <= blessingWords.length - 5; i += 1) {
    if (phrases.has(blessingWords.slice(i, i + 5).join(" "))) return true;
  }
  return false;
}
