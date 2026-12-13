// The rules of the festivals list's filters (src/lib/festivalFilters.ts): what the address may ask
// for, and which festivals match. Made-up festivals only.
import { describe, expect, it } from 'vitest'
import { festivalMonths, matches, monthLabel, readFilters, type FestivalFilters } from '@/lib/festivalFilters'

const known = { genres: ['rock', 'jazz'], locations: ['citadel-park'], months: ['2027-06', '2027-07'] }
const none: FestivalFilters = { genre: '', location: '', month: '', maxPrice: null }

// A made-up festival from 30 June to 2 July 2027 (stored the way the database keeps a day: UTC).
const festival = {
  startDate: '2027-06-30T10:00:00.000Z',
  endDate: '2027-07-02T10:00:00.000Z',
  price: 45,
  location: { slug: 'citadel-park' },
  genres: [{ slug: 'rock' }, { slug: 'pop' }],
}

describe('readFilters', () => {
  it('reads the filters the address asks for', () => {
    expect(readFilters({ genre: 'rock', location: 'citadel-park', month: '2027-07', maxPrice: '50' }, known)).toEqual({
      genre: 'rock',
      location: 'citadel-park',
      month: '2027-07',
      maxPrice: 50,
    })
  })

  it('reads an unknown value as "no filter", not as an error', () => {
    expect(readFilters({ genre: 'polka', location: 'moon', month: '1999-01', maxPrice: '33' }, known)).toEqual(none)
    expect(readFilters({ maxPrice: 'cheap' }, known)).toEqual(none)
    expect(readFilters({}, known)).toEqual(none)
  })

  it('uses the first value when a name is in the address twice', () => {
    expect(readFilters({ genre: ['jazz', 'rock'] }, known).genre).toBe('jazz')
  })
})

describe('festivalMonths', () => {
  it('lists every month a festival takes place in', () => {
    expect(festivalMonths(festival.startDate, festival.endDate)).toEqual(['2027-06', '2027-07'])
    expect(festivalMonths('2027-08-14T10:00:00.000Z', null)).toEqual(['2027-08'])
    expect(festivalMonths('2027-12-30T10:00:00.000Z', '2028-01-02T10:00:00.000Z')).toEqual(['2027-12', '2028-01'])
  })

  it('reads the day in Belgian time: just after midnight on 1 July is July', () => {
    // 30 June 22:30 UTC is 1 July 00:30 in Brussels (summer time).
    expect(festivalMonths('2027-06-30T22:30:00.000Z', null)).toEqual(['2027-07'])
  })

  it('gives no month for a festival without a first day', () => {
    expect(festivalMonths(null, null)).toEqual([])
  })
})

describe('monthLabel', () => {
  it('writes a month in words', () => {
    expect(monthLabel('2027-07')).toBe('July 2027')
  })
})

describe('matches', () => {
  it('lets every festival through when no filter is chosen', () => {
    expect(matches(festival, none)).toBe(true)
    expect(matches({}, none)).toBe(true)
  })

  it('checks each filter', () => {
    expect(matches(festival, { ...none, genre: 'rock' })).toBe(true)
    expect(matches(festival, { ...none, genre: 'jazz' })).toBe(false)
    expect(matches(festival, { ...none, location: 'citadel-park' })).toBe(true)
    expect(matches(festival, { ...none, location: 'somewhere-else' })).toBe(false)
    expect(matches(festival, { ...none, month: '2027-07' })).toBe(true)
    expect(matches(festival, { ...none, month: '2027-08' })).toBe(false)
    expect(matches(festival, { ...none, maxPrice: 50 })).toBe(true)
    expect(matches(festival, { ...none, maxPrice: 45 })).toBe(true)
    expect(matches(festival, { ...none, maxPrice: 25 })).toBe(false)
  })

  it('needs every chosen filter to match', () => {
    expect(matches(festival, { genre: 'rock', location: 'citadel-park', month: '2027-06', maxPrice: 50 })).toBe(true)
    expect(matches(festival, { genre: 'rock', location: 'citadel-park', month: '2027-06', maxPrice: 25 })).toBe(false)
  })

  it('never promises what it does not know: no price, no date or no location never match that filter', () => {
    expect(matches({}, { ...none, maxPrice: 150 })).toBe(false)
    expect(matches({}, { ...none, month: '2027-07' })).toBe(false)
    expect(matches({}, { ...none, location: 'citadel-park' })).toBe(false)
    // Genres and a location read as ids only (depth 0) have no slug to compare.
    expect(matches({ genres: [3], location: 4 }, { ...none, genre: 'rock' })).toBe(false)
  })

  it('shows a free festival under any highest price', () => {
    expect(matches({ price: 0 }, { ...none, maxPrice: 25 })).toBe(true)
  })
})
