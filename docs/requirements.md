# Requirements

What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A user can book a place in one of the festivals slots, with a name and an e-mail address, and sees a confirmation that says the booking is saved.| Booking a slot in a festival and checks if its not sold out| On Soundgates live website, book a slot for a festival. Confirmation says the booking is saved, and the staff member sees it on the admins page | Not yet |
| R2 |A slot with no places left cannot be booked, and the page says which slots still have room.|  the staff’s need to know how many people are coming, so that no festival gets overbooked |  on Soundgates page, book all slots of the 15:30 festival, then try  booking for it. The booking is refused with a clear message, no booking is saved, and the page names the slots that still have room. | Not yet |
| R3 |Before booking, a user can find what a ticket to a festival costs | finding a price |  a person who has not seen the site starts on the home page and finds the prices without help. | Not yet |
| R4 | Before arriving, a user can see what to bring to a festival | A person knows what to bring so he/she has a good experience | A staff member opens the live site and sees what to bring on the website| Not yet |
| R5 | A user can complete a booking with the keyboard alone, always seeing which field or button they are on (the focus), and every form field has a visible label. | booking a slot; the same need as R1. | on Soundgates page, book a slot using only the keyboard: you can always see which field or button you are on, and every field shows its label next to it, also after you have typed in it. | Not yet |
