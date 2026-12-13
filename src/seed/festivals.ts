// SoundGate's made-up festivals: the genres, the locations, the festivals and their days that the seed
// (src/seed/seed.ts) adds to a NEW database, so a laptop or a test run has festivals to filter, compare
// and book from the first minute. Every name, place and date here is made up: this is a practice
// project. The venues are invented; only the cities are real, so the locations read naturally.
//
// Like the rest of the seed, this reaches a database once: a site that already runs (the live site and
// its previews) never gets these festivals. Editors add the real (made-up) festivals there in /admin.
//
// Times are in Brussels time (summer: UTC+2). A day's `opens` is when the gates open; the festival's
// first and last day are stored at noon, so the day is the same in every time zone.

export const SEED_GENRES = [
  { name: 'Rock', slug: 'rock', description: 'Guitars, drums and loud nights.' },
  { name: 'Pop', slug: 'pop', description: 'Songs everyone can sing along to.' },
  { name: 'Jazz', slug: 'jazz', description: 'From big bands to late-night trios.' },
  { name: 'Electronic', slug: 'electronic', description: 'House, techno and everything with a beat.' },
  { name: 'Folk', slug: 'folk', description: 'Acoustic songs and stories, close to the stage.' },
] as const

export const SEED_LOCATIONS = [
  { name: 'Harbour Field', slug: 'harbour-field', city: 'Ostend' },
  { name: 'Riverside Meadow', slug: 'riverside-meadow', city: 'Antwerp' },
  { name: 'Old Mill Grounds', slug: 'old-mill-grounds', city: 'Ghent' },
  { name: 'Castle Lawn', slug: 'castle-lawn', city: 'Namur' },
] as const

type SeedGenre = (typeof SEED_GENRES)[number]['slug']
type SeedLocation = (typeof SEED_LOCATIONS)[number]['slug']

export type SeedFestival = {
  name: string
  slug: string
  summary: string
  startTime: string
  endTime: string
  // The first and the last day, as "2027-07-02" (the last one left out for a festival of one day).
  firstDay: string
  lastDay?: string
  price: number
  location: SeedLocation
  genres: SeedGenre[]
  // How many day tickets each day has. One number per day, from the first day on.
  tickets: number[]
}

export const SEED_FESTIVALS: SeedFestival[] = [
  {
    name: 'Harbour Lights',
    slug: 'harbour-lights',
    summary: 'Three days of pop and electronic music by the sea, with the last set at sunset.',
    startTime: '13:00',
    endTime: '23:30',
    firstDay: '2027-07-02',
    lastDay: '2027-07-04',
    price: 59,
    location: 'harbour-field',
    genres: ['pop', 'electronic'],
    tickets: [400, 400, 300],
  },
  {
    name: 'Riverside Rock',
    slug: 'riverside-rock',
    summary: 'Loud guitars on the riverbank: two days of rock bands from all over Belgium.',
    startTime: '12:00',
    endTime: '23:00',
    firstDay: '2027-06-30',
    lastDay: '2027-07-01',
    price: 45,
    location: 'riverside-meadow',
    genres: ['rock'],
    tickets: [500, 500],
  },
  {
    name: 'Old Mill Jazz Nights',
    slug: 'old-mill-jazz-nights',
    summary: 'Small stages, big sounds: jazz trios and big bands in the courtyard of an old mill.',
    startTime: '18:00',
    endTime: '23:59',
    firstDay: '2027-08-13',
    lastDay: '2027-08-14',
    price: 32,
    location: 'old-mill-grounds',
    genres: ['jazz'],
    // Only a few tickets on the first night: a quick way to see a day sell out.
    tickets: [2, 150],
  },
  {
    name: 'Castle Folk Day',
    slug: 'castle-folk-day',
    summary: 'One day of folk and acoustic songs on the lawn below the castle. Bring a blanket.',
    startTime: '11:00',
    endTime: '21:00',
    firstDay: '2027-08-21',
    price: 25,
    location: 'castle-lawn',
    genres: ['folk', 'pop'],
    tickets: [200],
  },
  {
    name: 'Late Summer Beats',
    slug: 'late-summer-beats',
    summary: 'The last big party of the summer: electronic music on two stages until late.',
    startTime: '14:00',
    endTime: '23:59',
    firstDay: '2027-09-03',
    lastDay: '2027-09-04',
    price: 69,
    location: 'riverside-meadow',
    genres: ['electronic'],
    tickets: [600, 600],
  },
]

const DAY = 24 * 60 * 60 * 1000

/** A festival's first or last day as the database keeps it: noon on that day, Brussels summer time. */
export function festivalDay(day: string): string {
  return `${day}T10:00:00.000Z`
}

/**
 * When each day of a festival opens its gates, as the database keeps it (UTC): one time per day,
 * from the first day on, at the festival's start time in Brussels summer time (UTC+2).
 */
export function dayOpenings(festival: SeedFestival): string[] {
  const [hours, minutes] = festival.startTime.split(':').map(Number)
  const first = Date.parse(`${festival.firstDay}T00:00:00.000Z`)
  return festival.tickets.map((_, index) => new Date(first + index * DAY + ((hours - 2) * 60 + minutes) * 60 * 1000).toISOString())
}
