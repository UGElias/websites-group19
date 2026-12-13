// Small helpers that turn stored values into the words users read. Every page uses these, so a price
// or a time looks the same everywhere on the site (and you change the format here, once).
import type { Media } from '@/payload-types'

// The time zone every time on the site is shown in: Belgium's own. The database keeps UTC.
export const SITE_TIME_ZONE = 'Europe/Brussels'

/** 15 -> "EUR 15"; 89.5 -> "EUR 89.50" (cents only when the price has them). */
export function formatPrice(euros: number): string {
  return `EUR ${Number.isInteger(euros) ? euros : euros.toFixed(2)}`
}

type When = {
  startDate?: string | null
  endDate?: string | null
  startTime: string
  endTime?: string | null
}

/**
 * The days of a festival, from its first and last day: "12 July 2027", "12–14 July 2027" or
 * "30 June – 2 July 2027" (formatRange leaves out what both days share). Null when the festival has
 * no first day yet: then nothing is shown, never a made-up date.
 */
export function formatDates(startDate?: string | null, endDate?: string | null): string | null {
  if (!startDate) return null
  const dates = new Intl.DateTimeFormat('en-GB', { timeZone: SITE_TIME_ZONE, dateStyle: 'long' })
  const start = new Date(startDate)
  return endDate ? dates.formatRange(start, new Date(endDate)) : dates.format(start)
}

/**
 * When a festival happens, from its record: "12–14 July 2027 · 12:00–23:00", or only the hours
 * ("12:00–23:00") while it has no dates yet.
 */
export function formatWhen({ startDate, endDate, startTime, endTime }: When): string {
  const hours = endTime ? `${startTime}–${endTime}` : `from ${startTime}`
  const dates = formatDates(startDate, endDate)
  return dates ? `${dates} · ${hours}` : hours
}

/**
 * When a festival day (time slot) starts, as people in Brussels read it: "Saturday 10 October, 15:00".
 * The database keeps every time in UTC (world time), which is 1 hour behind Brussels in winter and 2 in
 * summer, so the stored value is always turned into Brussels time first. The list, the form and the
 * confirmation all use this, so a slot reads the same everywhere.
 */
export function formatSlotTime(startsAt: string | Date): string {
  const date = new Date(startsAt)
  const day = new Intl.DateTimeFormat('en-GB', { timeZone: SITE_TIME_ZONE, weekday: 'long', day: 'numeric', month: 'long' }).format(date)
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: SITE_TIME_ZONE, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(date)
  return `${day}, ${time}`
}

/**
 * How many tickets a festival day still has, in words: "2 tickets left", "1 ticket left" or "Sold
 * out". Each place of a time slot is one day ticket, so the user reads tickets, the word they buy.
 */
export function placesLabel(placesLeft: number): string {
  if (placesLeft <= 0) return 'Sold out'
  return placesLeft === 1 ? '1 ticket left' : `${placesLeft} tickets left`
}

/**
 * An image record from the media library, ready for next/image: its address, its description (alt)
 * and its size. Returns null when there is no image, or it was only stored as a number (depth 0).
 */
export function imageFrom(media: number | Media | null | undefined) {
  if (!media || typeof media !== 'object' || !media.url) return null
  return { src: media.url, alt: media.alt, width: media.width ?? 1200, height: media.height ?? 800 }
}
