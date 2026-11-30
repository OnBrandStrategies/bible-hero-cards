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
      <section className="spread">
        <div>
          <p className="kicker">For a baptism, a birthday, a quiet Sunday</p>
          <h1>Their name, on a hero’s card.</h1>
          <p className="lede">
            A trading card for a child you love. You choose the hero. We set a verse from
            the King James Version beside a short blessing written for them. {price}, once.
          </p>
          <Link className="btn" href="/quiz">Make their card</Link>
          <p className="fineprint">No subscription. A photo is optional, and it stays private. You choose the day the gift goes out.</p>
          {demo && (
            <p className="banner">
              This press is running a sample. Nothing is charged until a Stripe test key is set.
            </p>
          )}
        </div>
        <SampleCard />
      </section>

      <section className="section">
        <h2>How a card is made</h2>
        <ol className="making">
          <li>
            <span className="num">01</span>
            <div>
              <strong>Their name, and a hero</strong>
              <span className="muted">Age, a favorite story, and up to three virtues. A picture if you want one.</span>
            </div>
          </li>
          <li>
            <span className="num">02</span>
            <div>
              <strong>A proof, before you pay</strong>
              <span className="muted">The stamp is part of the picture. It comes off only after the card is paid for.</span>
            </div>
          </li>
          <li>
            <span className="num">03</span>
            <div>
              <strong>Give it, or keep the date</strong>
              <span className="muted">Send the page now, or on a morning you choose. Print the card at the kitchen table.</span>
            </div>
          </li>
        </ol>
      </section>

      <section className="section">
        <h2>The eight</h2>
        <p className="muted">Each card carries that hero’s story, in the King James words.</p>
        <ol className="toc">
          {listHeroes().map((hero, index) => (
            <li key={hero.id}>
              <b>{String(index + 1).padStart(2, "0")} {hero.name}</b>
              <span>{hero.epithet}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="sheet">
          <h2>In the envelope</h2>
          <dl>
            <dt>The card</dt>
            <dd>Front with their name and the hero. Back with one verse and a blessing.</dd>
            <dt>Eight readings</dt>
            <dd>A checked verse for each. The blessing is our own sentence. It is not scripture.</dd>
            <dt>A page to open</dt>
            <dd>The card turns over. A code opens free audio of the chapter. Print the sheet when you like.</dd>
            <dt>More to print, if you want it</dt>
            <dd>After the card, a comic, a coloring sheet, and a poster are {upsell}.</dd>
          </dl>
        </div>
      </section>
    </main>
  );
}
