# Test report

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

The report grows in two rounds. In the first round, one person does your primary task, and you fix the
most important problem you saw. In the second round, a person does the same task again after your
change, and you write the release check.

## What was tested, and how

<table width="100%"><tr></tr><tr><td>

**Guidance.** One task and one person are enough for the first round. Read the task to the person
in the same words you write here. Name nobody: write "a fellow learner" or "a family member". With
nobody to ask, do the task yourself in a private window, and write that nobody else was watched. The
person uses made-up details. Write the date with its year, like 6 May 2026.

**Example:** Task: "Reserve one seat for the author talk on Thursday. Use made-up details." Who took
part: one fellow learner, who had never seen our site. Success: she reserves the seat without help.
Version of the site: the live site. Device and browser: her own phone and its browser. Place: the
library. Date of the test: 6 May 2026.

</td></tr></table>

- **Task:** Book a festival ticket on our website. Choose an available time slot.
- **Who took part:** One fellow learner who had never used our website before.
- **Success:** The user successfully books a festival ticket without help and receives a booking confirmation
- **Version of the site:** The live website: https://websites-group19.vercel.app/rooms/test
- **Device and browser:** Laptop, Google Chrome
- **Place:** at home
- **Date of the test:** 7 december 2026

## What we saw

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per finding, with at least one row. Keep three things apart: what you
**saw** the person do (behaviour), what you **think** it means (interpretation), and what you are
**not sure** of (uncertainty).

**Example of one row:** Saw: she stopped at "3 places left" and asked whether a child needs a place
of its own. Think: "places" does not say that each person needs one. Not sure: whether other people
would ask; we watched one person.

</td></tr></table>

| # | Behaviour, Saw: The user could not find infromation about the capacity of the stage.
| Interpretation: The capacity information was not clearly visible on the website.
| Uncertainty: We only tested one person, so we do not know if other users would have the same problem.


## What we changed, and the retest

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each finding, say whether you fixed it, and why. For each fix, say what you
changed and name the pull request that made the change by its number, for example #21. That pull
request changes the site's code and is merged after the test. Copy the four lines below for each
further finding.

In the second round, add a line that starts with **Retest:** and gives the date, who tried the same
task again, and what happened.

**Example:** "Places" was unclear. Fixed in pull request #21: each event now says "3 seats left, one
per person". Retest on 13 May 2026 with a second fellow learner: he reserved two seats for himself
and a child without asking.

</td></tr></table>

- **Finding:** 1
- **Fixed or not fixed:** Fixed, because users need to know the capacity before making a booking
- **What we changed:** We added capacity information to the stage details page.
- **Pull request:** #4
Retest: On 12 Decemeber 2026, the user found the capacity information easily and completed the booking without help.

## The release check

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the release check before the site goes live. The three lines below are enough.
Do both of your user tasks on one device and browser, then with the keyboard only and at phone
width. The decision is one of three: release, release with a named follow-up, or hold. In the first
round, write "Not run yet" on each line.

**Example:** Device and browser: a laptop with Chrome and a phone with its own browser. Keyboard only
and phone width: both tasks completed; the focus ring on the "Reserve my seat" button was hard to
see, and we fixed it. Decision: release, with one follow-up: a test with a screen reader on a phone.

</td></tr></table>

- **Device and browser:** Both user tasks were completed successfully on a laptop using Google Chrome.
- **What we found with the keyboard only, and at phone width:** Both tasks could be completed using only the keyboard. All buttons were accessible. At phone width, the website displayed correctly, and the task could be colmpleted without problems.
- **Our decision:** release, no major problems were found.

## Not tested yet

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what remains untested, which conditions you did not test, and what could go wrong
because of it. One or two rows are enough.

**Example:** A screen reader on a phone: a user who relies on one may not hear that an event is full.

</td></tr></table>

| Not tested 1:The website with a screen reader --> What could go wrong because of it 1: Some users might have difficulty navigating the website or completing a booking
 Not tested 2:The website on different mobile browers --> What could go wrong because of it 2: Some buttons or booking fields might not display correctly|
