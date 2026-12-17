// The Tickets & Times page, /tickets-and-times: one table with every festival, its days, its hours,
// where it is and what a day ticket costs, so a user can compare them at a glance. This folder wins
// over [slug] for this address, so this file shows it.
//
// Where the words come from:
// - The title, intro and text: the record with the slug "tickets-and-times" in the Pages collection
//   in /admin. While that record does not exist yet, the page still works, with the title below.
// - The table: the festivals in /admin (Festivals). A festival added, changed or deleted there is
//   right in this table at the next visit; nothing about a festival is typed in this file.
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import { Notice } from '@/components/site/Notice'
import { PlainPage } from '@/components/site/PlainPage'
import { formatDates, formatPrice } from '@/lib/format'
import { findPage, pageMetadata } from '@/lib/pages'
import config from '@/payload.config'

// Read the database on every visit, so a festival changed in /admin shows at once.
export const dynamic = 'force-dynamic'

const SLUG = 'tickets-and-times'

// Used only while the page has no record in /admin yet.
const STAND_IN = {
  title: 'Tickets & Times',
  intro: 'Every festival at a glance: its days, its hours, where it is and what a day ticket costs.',
  body: null,
}

// On a wide screen this is an ordinary table. On a phone a table of six columns would push the page
// sideways, so there each row becomes a small block, and each cell shows its column's name in front
// of it (from data-label). The table header is then hidden visually, but stays for screen readers.
const CELL =
  'block px-4 py-1 sm:table-cell sm:py-3 sm:align-top before:font-semibold before:text-ink-soft before:content-[attr(data-label)_":_"] sm:before:content-none'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await findPage(SLUG)) ?? STAND_IN)
}

export default async function TicketsAndTimesPage() {
  const page = (await findPage(SLUG)) ?? STAND_IN
  const payload = await getPayload({ config })
  // Every festival, soonest first, with its location as a whole record (depth 1), so the table can
  // name it. At most 100: plenty for this site.
  const festivals = (await payload.find({ collection: 'clinics', sort: 'startDate', depth: 1, limit: 100 })).docs

  return (
    <PlainPage page={page}>
      {festivals.length === 0 ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p>The first festivals are announced soon. Their days, hours and prices will be here.</p>
        </Notice>
      ) : (
        <table className="w-full border-collapse text-left">
          {/* The caption says what the table is; sr-only, because the page title already says it. */}
          <caption className="sr-only">Festivals with their days, hours, location and day ticket price</caption>
          <thead className="sr-only sm:not-sr-only sm:table-header-group">
            <tr className="border-b-2 border-ink">
              <th scope="col" className="px-4 py-3">Festival</th>
              <th scope="col" className="px-4 py-3">Days</th>
              <th scope="col" className="px-4 py-3">Hours</th>
              <th scope="col" className="px-4 py-3">Location</th>
              <th scope="col" className="px-4 py-3">Day ticket</th>
            </tr>
          </thead>
          <tbody>
            {festivals.map((festival) => {
              // depth: 1 above gives the location as a whole record; an id alone has no name.
              const location = typeof festival.location === 'object' ? festival.location : null
              const days = formatDates(festival.startDate, festival.endDate)
              return (
                <tr key={festival.id} className="block border-b border-line py-3 sm:table-row sm:py-0">
                  {/* The festival's name is the row's heading, and links to its page to book. */}
                  <th scope="row" className="block px-4 py-1 text-lg font-bold sm:table-cell sm:py-3 sm:align-top sm:text-base">
                    <Link href={`/festivals/${festival.slug}`}>{festival.name}</Link>
                  </th>
                  {/* A fact the festival does not have yet shows a dash, never a made-up value. */}
                  <td data-label="Days" className={CELL}>{days ?? '–'}</td>
                  <td data-label="Hours" className={CELL}>{festival.startTime}–{festival.endTime}</td>
                  <td data-label="Location" className={CELL}>{location ? `${location.name}, ${location.city}` : '–'}</td>
                  {/* != null: a price of 0 (a free festival) is still shown. */}
                  <td data-label="Day ticket" className={CELL}>{festival.price != null ? formatPrice(festival.price) : '–'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </PlainPage>
  )
}
