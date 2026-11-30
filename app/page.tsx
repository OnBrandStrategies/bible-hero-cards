import Link from "next/link";
import { SampleCard } from "@/components/sample-card";
import { paymentMode, publicConfig } from "@/lib/config";
import { listHeroes } from "@/lib/heroes";
import { formatMoney } from "@/lib/pricing";

export default function HomePage() {
  const config = publicConfig();
  const price = formatMoney(config.cardPriceCents);
  const upsell = formatMoney(config.upsellPriceCents);
  const demo = paymentMode() !== "stripe";
  return (
    <main>
      <section className="layout hero">
        <div>
          <p className="eyebrow">A keepsake gift</p>
          <h1>A Bible hero card with their name on it.</h1>
          <p className="lede">
            For a child you love. A few taps, a free preview, then a trading card, eight
            King James verses, and a blessing written for them. {price}, once.
          </p>
          <Link className="btn" href="/quiz">Make their card</Link>
          <p className="fineprint">No subscription. Photos stay private. You choose when the gift email goes out.</p>
          {demo && (
            <p className="banner">
              This copy is in demo mode. Checkout will not charge a card until a Stripe test key is set.
            </p>
          )}
        </div>
        <SampleCard />
      </section>

      <section className="section">
        <h2>How it works</h2>
        <div className="steps">
          <article className="step">
            <strong>1. A short quiz</strong>
            <span className="muted">Name, age, a hero they love, and a card style. A photo is optional.</span>
          </article>
          <article className="step">
            <strong>2. A free preview</strong>
            <span className="muted">See the card with a watermark baked into the image, before you pay.</span>
          </article>
          <article className="step">
            <strong>3. Give it</strong>
            <span className="muted">Send the reveal page now or on a day you choose. Print the card at home.</span>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>Eight heroes</h2>
        <p className="muted">Each card quotes that hero&apos;s story from the King James Version.</p>
        <div className="hero-grid">
          {listHeroes().map((hero) => (
            <div className="hero-chip" key={hero.id}>
              <b>{hero.name}</b>
              <span className="small muted">{hero.epithet}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>What you receive</h2>
        <div className="include">
          <article>
            <h3>The card</h3>
            <p className="muted">Front with their name, hero, and story strengths. Back with a verse and a short blessing.</p>
          </article>
          <article>
            <h3>Eight blessings</h3>
            <p className="muted">A checked verse for each one. The blessing is original. It is not scripture, and it never replaces the verse.</p>
          </article>
          <article>
            <h3>A page to share</h3>
            <p className="muted">An animated reveal, a printable PDF, and a code that opens free audio of the hero&apos;s chapter.</p>
          </article>
        </div>
        <p className="fineprint">After checkout you can add a comic, a coloring sheet, and a poster for {upsell}.</p>
      </section>
    </main>
  );
}
