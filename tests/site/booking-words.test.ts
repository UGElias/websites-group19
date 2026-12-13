// The words a user reads while booking: each festival day is sold as day tickets, so the site speaks
// of tickets and days, not of the starter's places and time slots.
import { describe, expect, it } from 'vitest'
import { placesLabel } from '@/lib/format'

describe('placesLabel', () => {
  it('says how many tickets a festival day has left', () => {
    expect(placesLabel(2)).toBe('2 tickets left')
    expect(placesLabel(1)).toBe('1 ticket left')
  })

  it('says "Sold out" when none are left', () => {
    expect(placesLabel(0)).toBe('Sold out')
    expect(placesLabel(-1)).toBe('Sold out')
  })
})
