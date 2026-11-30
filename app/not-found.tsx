import Link from "next/link";

export default function NotFound() {
  return (
    <main className="narrow">
      <h1>That page is gone</h1>
      <p className="muted">The card may have been deleted, or the link is incomplete.</p>
      <Link className="btn" href="/">Back home</Link>
    </main>
  );
}
