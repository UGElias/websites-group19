# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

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

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Do we show a map of where SoundGate is, and from which service?
- **The need or requirement behind it:** a user with a question about a festival or a ticket looks
  for SoundGate on the Contact page; a map shows at a glance where the office is.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | The place as text on the Contact page; no data leaves the site. | A user must look up the way in another app. |
| A map from OpenStreetMap | A map with a marker on the Contact page, from the course's list of candidates. | No account, no key and no fee; the tile servers run on donations and give no guarantee. |
| A chat window (tawk.to) | Users could ask a question straight away. | An account, someone to answer the chat, and every message a user types goes to the provider. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** a map from OpenStreetMap on the Contact page.
- **What we installed, and where its settings are:** OpenStreetMap's own embed (an `<iframe>`), in
  `src/app/(site)/contact/page.tsx`, with a link under it that opens the same map on its own page.
  The place is in the `bbox` and `marker` numbers of the frame's address. Nothing else is installed,
  and there is no setting.
- **How we checked that it does what we expected:** TODO:
- **Who took part in the decision:** TODO:

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:** it needs no account and no key, and costs nothing: OpenStreetMap's tile usage
  policy asks for none. It sends less about users than a chat window would: only what a browser
  sends when it loads the map, and only on the Contact page.
- **What this evidence cannot tell us:** how many users would look at a map at all.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **The accounts it needs, and its cost in money and in time:** no account and no money; a few
  minutes to change the place on the map.
- **Who maintains it:** TODO: the role that keeps an eye on it
- **What we give up:** a guarantee: the tile servers run on donations, are "best-effort" and may
  block a site without notice. The map's "© OpenStreetMap contributors" line must stay visible.
- **How we could leave the service later:** delete the `<iframe>` and its link from the Contact page,
  and the part on the map from the privacy page.
- **The personal data that leaves our site, and whether it needs a cookie banner:** when the map
  loads, openstreetmap.org receives the user's IP address, browser and device, and the page that
  shows the map (its privacy policy, section 8.6). The privacy page says so. The policy says
  OpenStreetMap's services use cookies, but not whether the embedded map sets one. TODO: the team
  checks this in the browser (F12, Application, Cookies, on `/contact`) and decides whether a
  cookie banner is needed.
- **What happens to our site when the service is down:** the frame stays empty, and the rest of the
  Contact page, the e-mail address and the place as text, still works.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap Foundation: privacy policy | https://osmfoundation.org/wiki/Privacy_Policy | 13 December 2026 |
| OpenStreetMap Foundation: tile usage policy | https://operations.osmfoundation.org/policies/tiles/ | 13 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

We review it when the map stops loading on the live site, or when SoundGate's place changes.
