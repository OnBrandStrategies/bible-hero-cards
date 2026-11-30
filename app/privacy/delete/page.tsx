import type { Metadata } from "next";
import { DeleteForm } from "@/components/delete-form";

export const metadata: Metadata = { title: "Delete my data", robots: { index: false, follow: false } };

export default async function DeletePage({
  searchParams,
}: {
  searchParams: Promise<{ card?: string; token?: string }>;
}) {
  const query = await searchParams;
  return (
    <main className="narrow">
      <h1>Delete a card</h1>
      <p className="muted">
        Use the card id and the deletion code from the buyer&apos;s receipt. This removes the
        photo, the images, the PDF, the name, and the email addresses.
      </p>
      <DeleteForm cardId={query.card ?? ""} token={query.token ?? ""} />
    </main>
  );
}
