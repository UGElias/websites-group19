// The facts of our site, SoundGate. This file and the seed are where the first content of a new
// database comes from.
//
// SoundGate is a made-up site to discover and book music festivals in Belgium. The festivals, the
// place and the e-mail address are made up too: this is a practice project.
//
// The seed (src/seed/seed.ts) copies these facts into the database ONCE per database: after its first
// complete run it notes in the database that the example was added, and every later run, on each
// deploy too, adds nothing. From then on the records live in the database, editors change them in
// /admin, and this file is no longer read for them. Nothing you delete or change in /admin comes back
// after a deploy.
//
// So to change a fact on a site that already runs (the live site too), change it in /admin. A change
// here only reaches a new, empty database, such as a new laptop database.
//
// `as const` makes every value here fixed: TypeScript then knows, for example, that SITE_NAME is
// exactly 'SoundGate', not just "some text", and warns about a typo anywhere it is used.

// The site's name: in the header, the footer and every browser tab ("<Page> · SoundGate", from
// SITE_TITLE below). Change it here, once.
export const SITE_NAME = 'SoundGate'

// The browser tab's title. The home page shows the name alone; every other page gives only its own part
// (such as "Festivals") and Next.js adds " · " and the name after it, so a tab or a bookmark says both
// what the page is and which site it belongs to. Used by src/app/(site)/layout.tsx.
export const SITE_TITLE = { default: SITE_NAME, template: `%s · ${SITE_NAME}` }

export const SITE_FACTS = {
  // The place, the e-mail address and the pricing rule (below) go into the Site facts global
  // (src/globals/SiteFacts.ts): every page that shows them reads them from there.
  place: 'The SoundGate office, Ghent',
  email: 'hello@soundgate.example',
  pricingRule: 'Each ticket is for one festival day. This is a practice project: you never pay anything on this site.',
} as const

// Shown on the booking form, in the booking confirmation and on the privacy page. One copy here, so
// the three places can never say it differently. (The browser checks keep their own copy on purpose,
// in tests/e2e/helpers.ts, so a change here shows up there.)
export const MADE_UP_DATA_NOTICE = 'This is a practice project: use made-up details; no one will contact you.'

// What the booking confirmation page shows after a booking was saved.
export const BOOKING_CONFIRMATION = `Your booking is saved. ${MADE_UP_DATA_NOTICE}`

