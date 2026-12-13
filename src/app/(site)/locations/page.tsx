// All locations, /locations: where in Belgium the festivals take place, each with its festivals. A
// user who wants a festival close to home starts here. This folder wins over [slug] for /locations.
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Locations',
  description: 'Where the festivals on SoundGate take place, city by city.',
}

export default async function LocationsPage() {
  const payload = await getPayload({ config })
  // Each location with its festivals, read through the join on locations (src/collections/Locations.ts),
  // as whole records (depth 1) so the list can name them and say when they are.
  const locations = (
    await payload.find({
      collection: 'locations',
      sort: 'city',
      depth: 1,
      limit: 100,
      joins: { festivals: { limit: 100, sort: 'startDate' } },
    })
  ).docs

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Locations" intro="Where the festivals take place, city by city. Find one close to you." />

      {locations.length === 0 ? (
        <Notice tone="warning" label="No locations yet" className="max-w-3xl">
          <p>When the first festivals are announced, their locations are listed here.</p>
        </Notice>
      ) : (
        <ul className="grid gap-block lg:grid-cols-2">
          {locations.map((location) => {
            const festivals = (location.festivals?.docs ?? []).filter((festival) => typeof festival === 'object')
            return (
              <li key={location.id} className="grid">
                <FramedCard title={`${location.name}, ${location.city}`} accent="mint" headingLevel="h2">
                  {festivals.length === 0 ? (
                    <p className="text-ink-soft">No festival here yet.</p>
                  ) : (
                    <ul className="grid gap-2">
                      {festivals.map((festival) => (
                        <li key={festival.id}>
                          <Link href={`/festivals/${festival.slug}`}>{festival.name}</Link>
                          <span className="text-ink-soft"> · {formatWhen(festival)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </FramedCard>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
