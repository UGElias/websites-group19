For teams; a learner working alone can delete this file.

# Content and structure

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Different time slots to be added| Make communication more clear| Source? | Whole group | 2 | write |


## Content model

**After Hand In 2** 
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of the genre. (needs to be added)

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

| Collection | Its fields |
| --- | --- |
| Festivals (`clinics`) | name, slug, start time, end time, summary, first day, last day, price of a day ticket, location, genres |
| Festival days (`timeSlots`) | festival, starts at (the day and the hour the gates open), places (the tickets for that day) |
| Bookings | festival day, name, e-mail address, note, group size |
| Genres | name, slug, description |
| Locations | name, slug, city |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Festivals and festival days | One-to-many: a festival has many days; each day belongs to one festival |
| Festival days and bookings | One-to-many: a day has many bookings; each booking is for one day |
| Locations and festivals | One-to-many: a location hosts many festivals; each festival has one location |
| Festivals and genres | Many-to-many: a festival has several genres, and a genre has several festivals |

- **Our many-to-many:** festivals and genres. A festival's page (`/festivals/<slug>`) lists its genres; a genre's page (`/genres/<slug>`) lists its festivals.
- **Our drawing:** TODO: the line that shows the picture

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | What SoundGate is, and the festival coming up | festivals, about, contact |
| Festivals | `/festivals` | The list of festivals, with a filter in the address | each festival's page |
| A festival | `/festivals/<slug>` | The festival, its days and the tickets left, and the booking form | the confirmation |
| A genre | `/genres/<slug>` | The festivals of one genre (the other side of the many-to-many) | each festival's page |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | "address vercel" |
| The privacy page | "address vercel" |
| The not-found page | "address vercel" |

## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** Home, Festivals, Opening hours, About, Contact. (Opening hours is still to be decided.)
- **Why users will understand these words:** "Festivals" names what the site is about; we dropped "Rooms", which came from the starter and did not fit a festival site.

## Each user task, step by step

**Tasks after Hand In 2** 
Task 1: book a ticket for a festival day
1. On the home page, the user chooses "Festivals" in the menu.
2. The festivals list shows each festival. The user opens one and chooses "Book a ticket".
3. The festival's page shows its days with the tickets left. The user chooses a day.
4. The user fills in their name, email address, group size (optional), and can fill in a note (optional)
5. The user presses "Book this slot"
6. The site gives a confirmation of the booking

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** Update all references to the example site

1. Main title needs to be changed
2. Images need to be updated
3. Good to know needs to be updated

**Task 2:** 
