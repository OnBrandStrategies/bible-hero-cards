-- Bible Hero Cards
-- Private gift records. The Next.js server is the only writer and reader,
-- using the Supabase service role. Buyers do not have accounts.
--
-- RLS is forced on. There are no policies for anon or authenticated, and
-- those roles are revoked, so the Data API cannot read names, emails, or photos.
-- service_role has BYPASSRLS on Supabase and is the intended server credential.
-- Do not put the service role key in a NEXT_PUBLIC_ variable.

create table public.cards (
  id bigint generated always as identity primary key,
  public_id uuid not null,
  deletion_token uuid not null,
  child_name text not null,
  age_range text not null,
  hero_id text not null,
  virtues text[] not null,
  card_style text not null,
  photo_path text,
  art_path text,
  likeness_in_art boolean not null default false,
  buyer_email text,
  recipient_email text,
  gift_note text,
  deliver_at timestamptz,
  delivery_status text not null default 'draft',
  blessings jsonb not null default '[]'::jsonb,
  stats jsonb not null default '{}'::jsonb,
  paid boolean not null default false,
  upsell_paid boolean not null default false,
  stripe_session_id text,
  stripe_payment_intent_id text,
  upsell_session_id text,
  gift_sent_at timestamptz,
  receipt_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint cards_public_id_key unique (public_id),
  constraint cards_deletion_token_key unique (deletion_token),
  constraint cards_child_name_len check (char_length(child_name) between 1 and 40),
  constraint cards_age_range_check check (age_range in ('3-5', '6-8', '9-12', '13+')),
  constraint cards_hero_id_check check (
    hero_id in ('david', 'esther', 'daniel', 'moses', 'ruth', 'joseph', 'deborah', 'paul')
  ),
  constraint cards_style_check check (
    card_style in ('storybook', 'stained-glass', 'parchment', 'starry-night')
  ),
  constraint cards_delivery_status_check check (
    delivery_status in ('draft', 'scheduled', 'sent')
  ),
  constraint cards_virtues_count check (cardinality(virtues) between 1 and 3),
  constraint cards_virtues_known check (
    virtues <@ array['courage', 'kindness', 'faith', 'wisdom', 'gentleness', 'hope']::text[]
  ),
  constraint cards_gift_note_len check (gift_note is null or char_length(gift_note) <= 280)
);

-- Due gift emails are a small slice of the table. The cron reads this exact filter.
create index cards_due_gifts_idx
  on public.cards (deliver_at)
  where paid = true
    and deleted_at is null
    and gift_sent_at is null
    and delivery_status = 'scheduled';

create unique index cards_stripe_session_uidx
  on public.cards (stripe_session_id)
  where stripe_session_id is not null;

create index cards_buyer_email_active_idx
  on public.cards (buyer_email)
  where deleted_at is null and buyer_email is not null;

create table public.stripe_events (
  id text primary key,
  event_type text not null,
  processed_at timestamptz not null default now()
);

alter table public.cards enable row level security;
alter table public.cards force row level security;
alter table public.stripe_events enable row level security;
alter table public.stripe_events force row level security;

revoke all on table public.cards from public, anon, authenticated;
revoke all on table public.stripe_events from public, anon, authenticated;
revoke all on sequence public.cards_id_seq from public, anon, authenticated;

grant select, insert, update, delete on table public.cards to service_role;
grant select, insert, update, delete on table public.stripe_events to service_role;
grant usage, select on sequence public.cards_id_seq to service_role;

-- Original photos, previews, and print files. The bucket is private.
-- No storage policies are added for anon or authenticated.
-- The server reads objects with the service role (or a short-lived signed URL
-- created by that role). Kid photos are never given a public URL.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'card-assets',
  'card-assets',
  false,
  10485760,
  array['image/png', 'image/jpeg', 'image/webp', 'application/pdf']
)
on conflict (id) do nothing;
