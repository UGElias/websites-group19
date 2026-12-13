// The festivals, /festivals: the list a user compares festivals in, by genre, place, month and price.
// The filters are a plain form that sends with GET, so they travel in the address
// (/festivals?genre=rock&maxPrice=50): it works without JavaScript, the Back button returns to it,
// and a filtered list can be bookmarked or shared. The rules live in src/lib/festivalFilters.ts.
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { TrackStep } from '@/components/site/TrackStep'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { anyFilter, festivalMonths, MAX_PRICES, matches, monthLabel, readFilters, type FestivalFilters } from '@/lib/festivalFilters'
import { formatPrice, formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// The page's picture, from the media library. To use another one, upload it in /admin and put its
// file name here.
const FESTIVALS_IMAGE = 'clinic-tools'

export const metadata: Metadata = {
  title: 'Festivals',
  description: 'Compare the festivals on SoundGate by genre, place, month and price, then book a ticket.',
}

// The address's ?genre=...&location=...&month=...&maxPrice=... (Next.js passes them; a test may call
// the page without them).
type Props = { searchParams?: Promise<Record<string, string | string[] | undefined>> }

export default async function FestivalsPage({ searchParams }: Props = {}) {
  const params = (await searchParams) ?? {}
  const payload = await getPayload({ config })
  // The choices for the filters.
  const genres = (await payload.find({ collection: 'genres', sort: 'name', depth: 0, limit: 100 })).docs
  const locations = (await payload.find({ collection: 'locations', sort: 'name', depth: 0, limit: 100 })).docs
  // Every festival, soonest first, with its location and genres as whole records (depth 1), so a card
  // can name them. At most 100: plenty for this site. The filters then pick from this list here,
  // instead of in the database, because a month needs Belgian time (src/lib/festivalFilters.ts).
  const all = (await payload.find({ collection: 'clinics', sort: 'startDate', depth: 1, limit: 100 })).docs
  // Only the months that have a festival: a month without one would always give an empty list.
  const months = [...new Set(all.flatMap((festival) => festivalMonths(festival.startDate, festival.endDate)))].sort()

  const filters = readFilters(params, {
    genres: genres.map((genre) => genre.slug),
    locations: locations.map((location) => location.slug),
    months,
  })
  const festivals = all.filter((festival) => matches(festival, filters))
  const filtered = anyFilter(filters)
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: FESTIVALS_IMAGE } }, limit: 1 })).docs[0]

  // The chosen filters in words, for the line that says how many festivals are left.
  const chosen = [
    genres.find((genre) => genre.slug === filters.genre)?.name,
    locations.find((location) => location.slug === filters.location)?.name,
    filters.month && monthLabel(filters.month),
    filters.maxPrice !== null && `up to ${formatPrice(filters.maxPrice)}`,
  ].filter(Boolean)

  return (
    <div className="grid gap-block pb-6">
      <PageTitle
        title="Festivals"
        intro="Compare festivals by genre, place, month and price. Then open one to book a ticket for one of its days."
        image={imageFrom(picture)}
      />

      <p>
        Or browse the festivals <Link href="/genres">by genre</Link> or <Link href="/locations">by location</Link>.
      </p>

      {/* The key is the filters in the address. "Clear filters", Back and a filter link all open this
          page without loading it again, and React would keep the old form: its lists would still
          show the old choices (defaultValue only counts the first time). A new key makes React build
          the form again, so the lists always show what the address asks for.
          autoComplete off: after Back, the browser itself would put back the choices last made in the
          lists, which may not be the filters the address (and so the list) shows. */}
      <form
        key={`${filters.genre}|${filters.location}|${filters.month}|${filters.maxPrice ?? ''}`}
        method="get"
        autoComplete="off"
        aria-label="Filter festivals"
        className="grid gap-4"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="grid gap-2">
            <Label htmlFor="genre">Genre</Label>
            <NativeSelect id="genre" name="genre" defaultValue={filters.genre}>
              <NativeSelectOption value="">Any genre</NativeSelectOption>
              {genres.map((genre) => (
                <NativeSelectOption key={genre.id} value={genre.slug}>{genre.name}</NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="location">Location</Label>
            <NativeSelect id="location" name="location" defaultValue={filters.location}>
              <NativeSelectOption value="">Any location</NativeSelectOption>
              {locations.map((location) => (
                <NativeSelectOption key={location.id} value={location.slug}>
                  {location.name}, {location.city}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="month">Month</Label>
            <NativeSelect id="month" name="month" defaultValue={filters.month}>
              <NativeSelectOption value="">Any month</NativeSelectOption>
              {months.map((month) => (
                <NativeSelectOption key={month} value={month}>{monthLabel(month)}</NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="maxPrice">Day ticket up to</Label>
            <NativeSelect id="maxPrice" name="maxPrice" defaultValue={filters.maxPrice?.toString() ?? ''}>
              <NativeSelectOption value="">Any price</NativeSelectOption>
              {MAX_PRICES.map((price) => (
                <NativeSelectOption key={price} value={price}>{formatPrice(price)}</NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="submit">Show festivals</Button>
          {/* A plain link to the list without any ?...: every filter back to "any" in one step. */}
          {filtered && <ButtonLink href="/festivals" variant="secondary">Clear filters</ButtonLink>}
        </div>
      </form>

      {/* role="status": a screen reader reads out how many festivals the filters left. */}
      <p role="status" className="font-semibold">
        {filtered
          ? `${chosen.join(' · ')}: ${festivals.length} ${festivals.length === 1 ? 'festival' : 'festivals'}`
          : `All festivals: ${festivals.length}`}
      </p>
      {filtered && <FilterUsed filters={filters} />}

      {all.length === 0 ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">Festivals coming soon</p>
          <p>When the first festival is announced, you can book your ticket from this page.</p>
        </Notice>
      ) : festivals.length === 0 ? (
        <Notice tone="warning" label="No festival" className="max-w-3xl">
          <p>No festival matches all of these filters. Choose &ldquo;Any&rdquo; for one of them, or show all festivals.</p>
          <ButtonLink href="/festivals" variant="secondary" className="mt-2 w-fit">Show all festivals</ButtonLink>
        </Notice>
      ) : (
        <ul className="grid gap-block lg:grid-cols-2">
          {festivals.map((festival) => {
            // depth: 1 above gives these as whole records; an id alone has no name to show.
            const location = typeof festival.location === 'object' ? festival.location : null
            const names = (festival.genres ?? []).flatMap((genre) => (typeof genre === 'object' ? [genre.name] : []))
            return (
              <li key={festival.id} className="grid">
                <FramedCard title={festival.name} href={`/festivals/${festival.slug}`} accent="coral" headingLevel="h2">
                  {/* The same four facts, in the same order, on every card: that is what makes the
                      festivals easy to compare. A fact the festival does not have yet is left out. */}
                  <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1">
                    <dt className="text-ink-soft">When</dt>
                    <dd className="font-semibold">{formatWhen(festival)}</dd>
                    {location && (
                      <>
                        <dt className="text-ink-soft">Where</dt>
                        <dd className="font-semibold [overflow-wrap:anywhere]">{location.name}, {location.city}</dd>
                      </>
                    )}
                    {names.length > 0 && (
                      <>
                        <dt className="text-ink-soft">Genres</dt>
                        <dd className="font-semibold">{names.join(', ')}</dd>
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
                  <p>{festival.summary}</p>
                  <ButtonLink href={`/festivals/${festival.slug}`} className="w-fit">Book a ticket</ButtonLink>
                </FramedCard>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

// Tells the analytics tool which filters were used (the event 'filter_used', src/lib/analytics.ts).
// Only the chosen values, never anything a user typed. `once`: the same filters in the same tab count
// once, also after a reload or Back.
function FilterUsed({ filters }: { filters: FestivalFilters }) {
  const props: Record<string, string> = {}
  if (filters.genre) props.genre = filters.genre
  if (filters.location) props.location = filters.location
  if (filters.month) props.month = filters.month
  if (filters.maxPrice !== null) props.maxPrice = String(filters.maxPrice)
  return <TrackStep event="filter_used" props={props} once={new URLSearchParams(props).toString()} />
}
