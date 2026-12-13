// The filters of the festivals list (/festivals): what the address asks for, and which festivals
// match. Kept apart from the page, without any database read, so a test can check every rule here.
//
// The filters travel in the address, for example /festivals?genre=rock&month=2027-07&maxPrice=50, so
// a filtered list works without JavaScript, can be bookmarked or shared, and Back returns to it.
import { SITE_TIME_ZONE } from './format'

// The highest prices a user can choose, in euros. Fixed steps instead of a free number: nothing to
// type, so nothing to type wrong.
export const MAX_PRICES = [25, 50, 75, 100, 150] as const

export type FestivalFilters = {
  genre: string
  location: string
  // A month as "2027-07" (year and month), the form <select> sends.
  month: string
  maxPrice: number | null
}

// What Next.js passes as the address's ?...: one text, a list (when a name is in it twice), or nothing.
type SearchParams = Record<string, string | string[] | undefined>

// One value of the address. When a name is in the address twice, the first one counts.
function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? ''
}

/**
 * The filters the address asks for. A value the site does not know (a typed-in address, an old
 * bookmark) is read as "no filter" for that one choice, never as an error: the page then still shows
 * festivals instead of an empty list for a reason the user cannot see.
 */
export function readFilters(params: SearchParams, known: { genres: string[]; locations: string[]; months: string[] }): FestivalFilters {
  const genre = first(params.genre)
  const location = first(params.location)
  const month = first(params.month)
  const maxPrice = Number(first(params.maxPrice))
  return {
    genre: known.genres.includes(genre) ? genre : '',
    location: known.locations.includes(location) ? location : '',
    month: known.months.includes(month) ? month : '',
    maxPrice: (MAX_PRICES as readonly number[]).includes(maxPrice) ? maxPrice : null,
  }
}

/** True when at least one filter is chosen. */
export function anyFilter(filters: FestivalFilters): boolean {
  return Boolean(filters.genre || filters.location || filters.month || filters.maxPrice !== null)
}

// "2027-07" for a date, in Belgian time: a festival on 1 July just after midnight in Brussels is
// still on 30 June in UTC, which the database keeps.
function monthKey(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: SITE_TIME_ZONE, year: 'numeric', month: '2-digit' }).formatToParts(date)
  const part = (type: string) => parts.find((item) => item.type === type)?.value
  return `${part('year')}-${part('month')}`
}

/**
 * Every month a festival takes place in, as "2027-07": one for a festival inside one month, more for
 * one that runs from the end of a month into the next. None while it has no first day yet.
 */
export function festivalMonths(startDate?: string | null, endDate?: string | null): string[] {
  if (!startDate) return []
  const start = monthKey(new Date(startDate))
  const end = endDate ? monthKey(new Date(endDate)) : start
  const months = [start]
  let [year, month] = start.split('-').map(Number)
  // A safety limit of 24 months: a wrong last day in /admin can never make this loop run on.
  while (months[months.length - 1] < end && months.length < 24) {
    month += 1
    if (month > 12) {
      month = 1
      year += 1
    }
    months.push(`${year}-${String(month).padStart(2, '0')}`)
  }
  return months
}

/** "2027-07" -> "July 2027", the words the month list shows. */
export function monthLabel(key: string): string {
  const [year, month] = key.split('-').map(Number)
  // The middle of the month, in UTC: the same month in every time zone.
  return new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(year, month - 1, 15))
}

// The parts of a festival the filters look at. The genres and the location are read as whole
// records (depth 1) or as ids (depth 0): only a whole record has a slug to compare.
type Filterable = {
  startDate?: string | null
  endDate?: string | null
  price?: number | null
  location?: number | { slug: string } | null
  genres?: (number | { slug: string })[] | null
}

/**
 * Does this festival match every chosen filter? A festival without a price never matches a highest
 * price, and one without dates never matches a month: the site cannot promise what it does not know.
 */
export function matches(festival: Filterable, filters: FestivalFilters): boolean {
  if (filters.genre && !(festival.genres ?? []).some((genre) => typeof genre === 'object' && genre.slug === filters.genre)) {
    return false
  }
  if (filters.location && !(typeof festival.location === 'object' && festival.location?.slug === filters.location)) {
    return false
  }
  if (filters.month && !festivalMonths(festival.startDate, festival.endDate).includes(filters.month)) {
    return false
  }
  if (filters.maxPrice !== null && (festival.price == null || festival.price > filters.maxPrice)) {
    return false
  }
  return true
}
