# Decision: analytics

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need or the requirement behind
it, and what you want the numbers to tell you.

**Example:** Do we measure how the site is used, and with which tool? The library wants to know how
many people who open an event's page go on to reserve a seat (requirement R1).

</td></tr></table>

- **The question:** Do we measure how SoundGate is used, and with which tool?
- **The need or requirement behind it:** we want to know how many users open the festivals list
  (task 2) and a festival's page, where the booking form is (task 1), so we can see whether users
  find their way from the home page to a booking.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. One of them is the simplest thing, which is the first row here. The other usual options
for analytics are Vercel Web Analytics, which the starter can switch on, and Matomo, only if someone
already hosts it for you. Add a row for each further option.

**Example:** No analytics: it costs nothing and collects nothing, but we cannot see whether anyone
opens an event's page.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | Nothing to set up, and no data about users leaves the site. | We cannot see whether anyone opens the festivals list or a festival's page. |
| Vercel Web Analytics | Page views per page, with the page users came from, their country and their kind of device. The starter has it built in (`src/lib/analytics.ts`). | Free on the Hobby plan up to 50,000 events a month, with one month of reports. Custom events (`filter_used`, `booking_saved`) need the paid Pro plan. |
| Matomo | Detailed statistics, custom events included. | Someone must host and maintain it; nobody does that for us. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose Vercel Web Analytics. It is switched on with `NEXT_PUBLIC_ANALYTICS=vercel` in
Vercel's settings and with **Enable** on the project's Analytics tab. We opened the live site with
the browser's Network tab open, and saw the request named `view` that records a page view.

</td></tr></table>

- **We chose:** Vercel Web Analytics.
- **What we installed, and where its settings are:** the starter's built-in support. The setting
  `NEXT_PUBLIC_ANALYTICS=vercel` is in `.env.production`, so the live site loads Vercel's
  `<Analytics />` (`src/app/(site)/layout.tsx`). The festivals list sends `filter_used` and the
  confirmation page sends `booking_saved` (`src/lib/analytics.ts`); on Hobby, Vercel drops those two.
  In Vercel, the project's **Analytics** tab must be switched on with **Enable**.
- **How we checked that it does what we expected:** TODO:
- **Who took part in the decision:** TODO:

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** It needs no second account, because the site already runs on Vercel. We read Vercel's
pricing page: the free plan includes page views. That page cannot tell us whether page views alone
will answer our question.

</td></tr></table>

- **Why we chose it:** it needs no second account, because the site already runs on Vercel, and the
  starter already holds the code. Vercel's pricing page says Web Analytics is free on Hobby up to
  50,000 events a month. Vercel's privacy page says it stores no IP address and uses no third-party
  cookies, so it fits a site that keeps as little about users as it can.
- **What this evidence cannot tell us:** whether page views alone answer our question: without
  custom events we cannot count how many users really book a ticket.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** On the free plan we see page views only, so we cannot count saved reservations. To
leave the tool, we remove the setting and switch Analytics off in Vercel.

</td></tr></table>

- **Its cost in money and in time:** no money on Hobby; a few minutes to switch it on and check it.
  Above 50,000 events a month, collection pauses until the next month.
- **Who maintains it:** TODO: the role that keeps an eye on it
- **What we give up:** custom events (filters used, bookings saved) and reports older than one
  month, which the free plan leaves out.
- **How we could leave the tool later:** remove `NEXT_PUBLIC_ANALYTICS` from `.env.production`,
  deploy again, and switch Analytics off in Vercel. The privacy page then drops its part on counting
  visits.
- **The data it collects about our users, and whether it needs a cookie banner:** per Vercel: the
  page, the page users came from, country and city, browser, device and operating system; no IP
  address; a visit is recognised by a hash of the request that is thrown away after 24 hours; no
  third-party cookies. The privacy page says so. Because it stores nothing on the user's device, we
  show no cookie banner. TODO: the team confirms this conclusion.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** Vercel's pricing page for Web Analytics, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel: Web Analytics privacy and compliance | https://vercel.com/docs/analytics/privacy-policy | 13 December 2026 |
| Vercel: Web Analytics limits and pricing | https://vercel.com/docs/analytics/limits-and-pricing | 13 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library asks how many reservations come from each event's page,
because the free plan cannot answer that.

</td></tr></table>

We review it when we need to know how many users really book a ticket, because the free plan
cannot count that, or when the site gets near 50,000 page views a month.
