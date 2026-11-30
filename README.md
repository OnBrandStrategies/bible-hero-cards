# Bible Hero Cards

A mobile-first gift shop for a personalized Bible-hero trading card. A parent or grandparent answers a short quiz, sees a watermarked preview, and pays once. After payment the recipient gets an email with a reveal page, a hi-res PNG, and a printable PDF of the card plus eight verse blessings.

Verses are quoted from a checked list in the King James Version (public domain). The model may write the blessing. It is never asked to write or alter the verse.

No live charges ship with this repo. Stripe is test-mode only, and a live secret key is refused.

## Stack

- Next.js (App Router) and TypeScript
- Tailwind CSS
- Supabase Postgres and private Storage
- Stripe Checkout and webhooks, test mode
- Gemini, behind `lib/providers`, for the illustration and the blessings
- Resend for gift and receipt email
- Vercel Cron for dated delivery

## Local demo, without accounts

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

With `GEMINI_API_KEY` and `RESEND_API_KEY` empty, illustrations and blessings are templates and emails land in `.data/outbox`. In development, open `/dev/outbox` to read them. With `STRIPE_SECRET_KEY` empty, checkout is a demo: the order is marked paid and nothing is charged. Say so on the preview page before you continue.

Cards and files live in `.data/` until you set Supabase. That folder is gitignored. Do not use it in production.

```bash
npm run typecheck
npm run lint
npm test
```

## Environment

See `.env.example` for every variable. Prices:

| Variable | Default | Rule |
| --- | --- | --- |
| `CARD_PRICE_CENTS` | `1900` ($19) | Clamped to $19–$25 |
| `UPSELL_PRICE_CENTS` | `900` ($9) | Comic, coloring sheet, poster |
| `PHYSICAL_CARD_PRICE_CENTS` | `1400` ($14) | Display only. Clamped to $12–$15 |

`FEATURE_PHYSICAL_CARD` stays `false`. The Prodigi and Lob providers are stubs and do not place orders.

Meta Pixel events (`QuizStart`, `ViewContent`, `InitiateCheckout`, `Purchase`) load only when `NEXT_PUBLIC_META_PIXEL_ID` is a numeric id.

## Supabase

1. Create a project.
2. In the SQL editor, run `supabase/migrations/20261130160000_init.sql`. It creates `cards` and `stripe_events`, forces row level security with no anon policies, and creates a private `card-assets` bucket.
3. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` on the server only. Never expose the service role key as `NEXT_PUBLIC_`.

The app has no end-user accounts. The Next.js server is the only database client. Kid photos are stored in the private bucket and read through a signed URL that expires in 60 seconds. That URL is not sent to the browser.

## Stripe test mode

1. Use a test secret key (`sk_test_...`). Keys that start with `sk_live_` or `rk_live_` are rejected.
2. Checkout uses inline `price_data`, so you do not create a Price in the Dashboard. The amount comes from `CARD_PRICE_CENTS` and `UPSELL_PRICE_CENTS`.
3. Add a webhook endpoint pointing at `https://YOUR_DOMAIN/api/webhooks/stripe` for `checkout.session.completed`, and set `STRIPE_WEBHOOK_SECRET`.
4. Locally:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

The success page also retrieves the Checkout Session and fulfills the order if it is paid, so a slow webhook does not leave a paid buyer waiting. Fulfillment is idempotent.

Test card: `4242 4242 4242 4242`, any future expiry, any CVC. Use Stripe’s test cards only.

Demo checkout (`ALLOW_DEMO_CHECKOUT` or a local server with no Stripe key) must stay off in production. If a test secret key is set, it is used and the demo path is not.

## Gemini and Resend

Set `GEMINI_API_KEY` to call Gemini. `GEMINI_TEXT_MODEL` and `GEMINI_IMAGE_MODEL` select the models (`gemini-2.5-flash` and `gemini-2.5-flash-image` by default). Change those env vars, or replace the class in `lib/providers`, to swap the model. If the image call fails, the card uses the built-in illustration. If a blessing quotes a verse or breaks the rules, that line is replaced with a template.

Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL`. The from-address must use a domain you have verified in Resend. The buyer gets a receipt immediately, including the deletion code. The recipient gets the gift link at the chosen time.

## Scheduled delivery

`vercel.json` runs `GET /api/cron/deliver-gifts` every hour. Set `CRON_SECRET`. Vercel sends `Authorization: Bearer <CRON_SECRET>`. The route sends gift emails that are due and retries receipts that failed. In production the route returns 401 when the secret is missing or wrong.

## Privacy

`/privacy` is the short note. `/privacy/delete` removes the original photo, generated files, name, note, and emails when the buyer presents the card id and the deletion code from the receipt. The reveal link then 404s.

## Going live

Do these only when the owner approves. This repo does not turn on live charges, ad spend, or a domain purchase.

1. Deploy on Vercel from this repo. Set `NEXT_PUBLIC_APP_URL` to the real origin, with no trailing slash.
2. Create the Supabase project, run the migration, and set the URL and service role key.
3. Stay on Stripe **test** keys until a test purchase, webhook, email, and reveal all succeed. Switching to live keys is a separate approval. This build refuses `sk_live_` keys so a live charge cannot happen by pasting one into the current env.
4. Create a Gemini API key and a Resend account with a verified domain.
5. Generate `CRON_SECRET` and confirm the hourly cron in the Vercel project.
6. Add the Meta Pixel id only when you are ready to measure ads.
7. Leave `FEATURE_PHYSICAL_CARD` false until a print provider is approved.
8. Unset `ALLOW_DEMO_CHECKOUT`.

### Accounts and keys the owner provides

| Account | What to copy into env |
| --- | --- |
| Supabase | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` |
| Stripe (test, then live only after approval) | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` |
| Google AI Studio (Gemini) | `GEMINI_API_KEY` |
| Resend | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` on a verified domain |
| Vercel | Hosting, the env vars above, and `CRON_SECRET` |
| Domain registrar | The hostname used in `NEXT_PUBLIC_APP_URL` (buy it only when approved) |
| Meta (optional, for ads) | `NEXT_PUBLIC_META_PIXEL_ID` |
| Prodigi or Lob (later, not live) | `PRODIGI_API_KEY` or `LOB_API_KEY`, and `FEATURE_PHYSICAL_CARD=true` |

You also choose `CARD_PRICE_CENTS` ($19–$25) and `UPSELL_PRICE_CENTS`.

## Product map

- `/` landing page
- `/quiz` six steps: name, age, optional photo, hero, virtues, style
- `/preview/[id]` watermarked card and gift details
- Stripe Checkout, then `/upsell/[id]`
- `/card/[id]` animated reveal, downloads, and a QR code to the hero’s free audio chapter
- `/api/webhooks/stripe` marks the order paid and builds the files
- `/api/cron/deliver-gifts` sends dated emails

Audio links are a mapping table in `lib/heroes.ts` to King James chapters on bible.is (Faith Comes By Hearing). They are listening links, not files we host.
