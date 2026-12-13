// The seed's made-up festivals (src/seed/festivals.ts): their days and opening times are right, and
// every festival links only to genres and locations the seed also adds.
import { describe, expect, it } from 'vitest'
import { dayOpenings, festivalDay, SEED_FESTIVALS, SEED_GENRES, SEED_LOCATIONS } from '@/seed/festivals'
import { formatDates, formatSlotTime } from '@/lib/format'

const DAY = 24 * 60 * 60 * 1000

describe('the seed festivals', () => {
  it('opens each day at the festival start time, in Brussels time', () => {
    const harbour = SEED_FESTIVALS.find((festival) => festival.slug === 'harbour-lights')!
    expect(dayOpenings(harbour).map(formatSlotTime)).toEqual([
      'Friday 2 July, 13:00',
      'Saturday 3 July, 13:00',
      'Sunday 4 July, 13:00',
    ])
    // The exact spaces around the dash are the browser's (Intl) own choice, so only the days count here.
    expect(formatDates(festivalDay(harbour.firstDay), festivalDay(harbour.lastDay!))).toMatch(/^2\s*–\s*4 July 2027$/)
  })

  it('gives every festival one ticket number per day, from its first to its last day', () => {
    for (const festival of SEED_FESTIVALS) {
      const days = festival.lastDay ? (Date.parse(festival.lastDay) - Date.parse(festival.firstDay)) / DAY + 1 : 1
      expect(festival.tickets, festival.slug).toHaveLength(days)
      expect(festival.tickets.every((tickets) => Number.isInteger(tickets) && tickets > 0), festival.slug).toBe(true)
    }
  })

  it('links only to genres and locations the seed adds, and uses each slug once', () => {
    const genres = new Set(SEED_GENRES.map((genre) => genre.slug))
    const locations = new Set(SEED_LOCATIONS.map((location) => location.slug))
    for (const festival of SEED_FESTIVALS) {
      expect(locations.has(festival.location), festival.slug).toBe(true)
      expect(festival.genres.every((genre) => genres.has(genre)), festival.slug).toBe(true)
    }
    const slugs = SEED_FESTIVALS.map((festival) => festival.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })
})
