import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="narrow">
      <h1>Privacy</h1>
      <p>
        A parent or grandparent makes a card for a child. We store the child&apos;s first name,
        an age range, the hero and virtues you chose, your email, the recipient&apos;s email,
        an optional gift note, and the delivery date.
      </p>
      <p>
        If you upload a photo, the original is kept in a private store. It is not given a public
        link. We re-save it without camera location data. The finished card is meant to be shared
        by its link, and it may show a portrait.
      </p>
      <p>
        Verses come from a checked list in the King James Version. A blessing, when a model writes
        one, is an original sentence. It is stored with the card. We do not ask the model to write
        scripture.
      </p>
      <p>
        Stripe processes the payment. We store the checkout id, not your card number. If email
        delivery is configured, Resend sends the gift and the receipt. Until then, messages stay
        on the server that made them.
      </p>
      <p>
        You can delete the photo, the card files, and the personal details with the deletion code
        from the receipt email. The public link stops working after that.
      </p>
    </main>
  );
}
