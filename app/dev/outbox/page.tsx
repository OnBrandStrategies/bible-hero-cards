import { readdir, readFile } from "fs/promises";
import path from "path";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function OutboxPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const dir = path.join(process.cwd(), ".data", "outbox");
  let files: string[] = [];
  try {
    files = (await readdir(dir)).filter((file) => file.endsWith(".json")).sort().reverse();
  } catch {
    files = [];
  }
  const messages = await Promise.all(
    files.slice(0, 20).map(async (file) => {
      const raw = await readFile(path.join(dir, file), "utf8");
      return JSON.parse(raw) as { to: string; subject: string; html: string; kind: string };
    }),
  );
  return (
    <main className="narrow">
      <h1>Email outbox</h1>
      <p className="muted">Shown only in development, when Resend is not configured. These were not sent.</p>
      {messages.length === 0 && <p>No messages yet.</p>}
      {messages.map((message) => (
        <article className="panel" key={`${message.kind}-${message.to}-${message.subject}`}>
          <p><strong>{message.kind}</strong> to {message.to}</p>
          <p>{message.subject}</p>
          <div dangerouslySetInnerHTML={{ __html: message.html }} />
        </article>
      ))}
    </main>
  );
}
