// One festival's page, /festivals/<slug>: our main task, "book a ticket for a festival day". It
// shows the festival and the booking form with its days (time slots) that have not started yet and
// the tickets left. The checks and the save are in src/tasks/book-slot/ (see its README.md).
//
// Festivals are stored in the `clinics` collection: renaming a collection's slug needs a migration,
// so the code keeps that name and calls each record a festival.
//
// Bookings are private: this page reads only HOW MANY bookings each slot has, never a name or an
// e-mail address.
import { randomUUID } from 'node:crypto'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { BookingForm } from '@/components/site/BookingForm'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { formatPrice, formatSlotTime, formatWhen, imageFrom } from '@/lib/format'
import { membersAreaOn, signedInMember } from '@/lib/membersArea'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// The festival's picture, from the media library. To use another one, upload it in /admin and put
// its file name here.
const FESTIVAL_IMAGE = 'clinic-tools'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findFestival = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'clinics',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    joins: false,
  })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const festival = await findFestival((await params).slug)
  if (!festival) return {}
  return { title: festival.name, description: festival.summary }
}

export default async function FestivalPage({ params }: Props) {
  const festival = await findFestival((await params).slug)
  // No festival with this slug: the "not found" page, which explains and offers a way on.
  if (!festival) notFound()
  const payload = await getPayload({ config })

  // The festival's time slots that have not started yet, earliest first. At most the next 100: the
  // later ones appear here as the earlier ones pass.
  const upcoming = await payload.find({
    collection: 'timeSlots',
    where: {
      clinic: { equals: festival.id },
      startsAt: { greater_than: new Date().toISOString() },
    },
    sort: 'startsAt',
    depth: 0,
    limit: 100,
    joins: false,
  })
  // The bookings of those slots, in one question to the database. Bookings are private, so this
  // server code reads them with overrideAccess: true, and `select` fetches only which slot each one is
  // for: never a name or an e-mail address. (No slots: nothing to ask.)
  const booked =
    upcoming.docs.length === 0
      ? { docs: [] }
      : await payload.find({
          collection: 'bookings',
          where: { timeSlot: { in: upcoming.docs.map((slot) => slot.id) } },
          select: { timeSlot: true },
          depth: 0,
          pagination: false,
          overrideAccess: true,
        })
  // How many bookings each slot has: slot id -> number of bookings.
  const taken = new Map<number, number>()
  for (const booking of booked.docs) {
    const slotId = booking.timeSlot as number
    taken.set(slotId, (taken.get(slotId) ?? 0) + 1)
  }
  // For each slot: its time in words and how many places are left.
  const slots = upcoming.docs.map((slot) => ({
    id: slot.id,
    label: formatSlotTime(slot.startsAt),
    placesLeft: Math.max(0, slot.places - (taken.get(slot.id) ?? 0)),
  }))
  const allFull = slots.length > 0 && slots.every((slot) => slot.placesLeft === 0)

  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: FESTIVAL_IMAGE } },
      limit: 1,
    })
  ).docs[0]
  // depth: 1 above gives the location and the genres as whole records (name, slug), not only ids.
  const location = typeof festival.location === 'object' ? festival.location : null
  const genres = (festival.genres ?? []).filter((genre) => typeof genre === 'object')

  // The optional members' area (src/lib/membersArea.ts): who is logged in, so the form can say that
  // this booking will be saved to their account and fill in their name and e-mail address. While the
  // area is off this asks for nothing at all - not the request's headers, and not the members
  // collection - and the form below is exactly the one everyone else sees.
  const member = membersAreaOn() ? await signedInMember(payload, await headers()) : null

  return (
    <article className="pb-6">
      <ParentLink href="/festivals" label="Festivals" current={festival.name} />
      <PageTitle
        title={festival.name}
        intro="Choose a festival day and book your ticket here."
        image={imageFrom(picture)}
        className="mt-3 sm:mt-4"
      />

      <div className="grid gap-block lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        {/* First in the page (a phone shows it first), on the right on wide screens. */}
        <section
          aria-labelledby="facts"
          className="framed grid gap-4 p-6 offset-coral lg:col-start-2 lg:row-start-1"
        >
          <h2 id="facts" className="text-xl">
            At a glance
          </h2>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt className="text-ink-soft">When</dt>
            <dd className="font-semibold">{formatWhen(festival)}</dd>
            {location && (
              <>
                <dt className="text-ink-soft">Where</dt>
                <dd className="min-w-0 font-semibold [overflow-wrap:anywhere]">
                  {location.name}, {location.city}
                </dd>
              </>
            )}
            {/* != null: a price of 0 (a free festival) is still shown. */}
            {festival.price != null && (
              <>
                <dt className="text-ink-soft">Day ticket</dt>
                <dd className="font-semibold">{formatPrice(festival.price)}</dd>
              </>
            )}
          </dl>
        </section>

        <div className="grid content-start gap-block lg:col-start-1 lg:row-start-1">
          <section aria-labelledby="about" className="grid gap-3">
            <h2 id="about" className="text-2xl">
              About the festival
            </h2>
            <p className="max-w-(--container-reading)">{festival.summary}</p>
            {festival.whatToBring && festival.whatToBring.length > 0 && (
              <section aria-labelledby="what-to-bring" className="grid gap-3">
                <h2 id="what-to-bring" className="text-2xl">
                  What to bring
                </h2>
                <ul className="grid list-disc gap-1 pl-5">
                  {festival.whatToBring.map((entry) => (
                    <li key={entry.id ?? entry.item}>{entry.item}</li>
                  ))}
                </ul>
              </section>
            )}
            {/* The many-to-many seen from the festival: each genre leads to its own page, which lists
                its festivals (the other side, src/app/(site)/genres/[slug]/page.tsx). */}
            {genres.length > 0 && (
              <section aria-labelledby="genres" className="grid gap-3">
                <h2 id="genres" className="text-2xl">
                  Genres
                </h2>
                <ul className="grid gap-1">
                  {genres.map((genre) => (
                    <li key={genre.id}>
                      <Link href={`/genres/${genre.slug}`}>{genre.name}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </section>

          <section aria-labelledby="book" className="framed grid gap-5 p-5 offset-coral sm:p-8">
            <h2 id="book" className="text-2xl">
              Book a ticket
            </h2>
            {slots.length === 0 ? (
              <Notice tone="warning" label="No days yet">
                <p>There are no festival days to book yet. Check back soon.</p>
              </Notice>
            ) : allFull ? (
              <Notice tone="warning" label="Sold out">
                <p className="font-semibold">Every festival day is sold out.</p>
                <p>Check this page again later: a ticket frees up when someone cancels.</p>
              </Notice>
            ) : (
              // The time slots are shown inside the form, by SlotPicker (src/components/site/SlotPicker.tsx).
              // requestId: a new random code for each form, so the same form sent twice saves one booking.
              // The form's prop is still called `clinic`: it is the slug the booking code looks
              // up in the `clinics` collection.
              <BookingForm
                clinic={festival.slug}
                slots={slots}
                requestId={randomUUID()}
                member={member && { name: member.name ?? '', email: member.email }}
              />
            )}
          </section>
        </div>
      </div>
    </article>
  )
}
