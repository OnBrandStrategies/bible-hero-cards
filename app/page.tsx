import type { Metadata } from "next";
import Link from "next/link";
import { HeroMark } from "@/components/hero-mark";
import { SampleCard } from "@/components/sample-card";
import { paymentMode, publicConfig } from "@/lib/config";
import { listHeroes } from "@/lib/heroes";
import { formatMoney } from "@/lib/pricing";

const headline = "Inspire your kids and grandkids with heroes of the Bible";
const description = `${headline}. A personalized card with their name, a verse, and a blessing.`;

export const metadata: Metadata = {
  title: { absolute: headline },
  description,
};

export default function HomePage() {
  const config = publicConfig();
  const price = formatMoney(config.cardPriceCents);
  const upsell = formatMoney(config.upsellPriceCents);
  const demo = paymentMode() !== "stripe";
  return (
    <main>
      <section className="hero-joy">
        <p className="pill">A gift for a child you love</p>
        <h1>{headline}</h1>
        <p className="lede">
          Pick a story they already love. We put their name on a card, with a King James
          verse and a short blessing written for them. A grandparent gift that fits in a pocket.
        </p>
        <Link className="btn" href="/quiz">Make their card</Link>
        <p className="fineprint">Free to look at first. {price} when you want to keep it.</p>
        {demo && (
          <p className="banner">
            You are seeing a sample. Nothing is charged until payments are turned on.
          </p>
        )}
        <SampleCard />
      </section>

      <section className="section">
        <p className="pill">How a card is made</p>
        <h2>Three small steps</h2>
        <ol className="steps">
          <li>
            <span>1</span>
            <div>
              <strong>Tell us about them</strong>
              <p>A first name, an age, and a hero. A photo if you would like one on the card.</p>
            </div>
          </li>
          <li>
            <span>2</span>
            <div>
              <strong>See it before you pay</strong>
              <p>The proof has a stamp on it. The stamp comes off when the card is paid for.</p>
            </div>
          </li>
          <li>
            <span>3</span>
            <div>
              <strong>Give it to them</strong>
              <p>Send the page today, or save it for a morning you choose. Print it at home.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="section">
        <p className="pill">The stories</p>
        <h2>Eight heroes they can know</h2>
        <ul className="hero-pills">
          {listHeroes().map((hero) => (
            <li key={hero.id}>
              <HeroMark id={hero.id} />
              <span>
                <b>{hero.name}</b>
                <span>{hero.epithet}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="soft-panel">
          <p className="pill">What you receive</p>
          <h2>A card, and a little more</h2>
          <ul className="receive">
            <li>
              <strong>The card</strong>
              Their name on the front. One verse and a blessing on the back.
            </li>
            <li>
              <strong>Eight verses</strong>
              Each verse is from the King James Version. The blessing beside it is ours, not scripture.
            </li>
            <li>
              <strong>A page to open together</strong>
              The card turns over. A QR code opens the chapter so you can hear it. You can print the sheet.
            </li>
          </ul>
          <p className="fineprint">If you want more paper later: a comic, a coloring page, and a poster for {upsell}.</p>
        </div>
      </section>
    </main>
  );
}
