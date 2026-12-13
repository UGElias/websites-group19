// All genres, /genres: a way into the festivals for a user who knows the music they like, but not
// the festivals. Each genre leads to its own page (/genres/<slug>), which lists its festivals.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Genres',
  description: 'The music genres on SoundGate, each with its festivals in Belgium.',
}

export default async function GenresPage() {
  const payload = await getPayload({ config })
  // Each genre with its festivals, read through the join on genres (src/collections/Genres.ts). Only
  // their number is shown here, so depth 0: the festivals as ids, not whole records.
  const genres = (
    await payload.find({
      collection: 'genres',
      sort: 'name',
      depth: 0,
      limit: 100,
      joins: { festivals: { limit: 100 } },
    })
  ).docs

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Genres" intro="Choose the music you like, and see which festivals play it." />

      {genres.length === 0 ? (
        <Notice tone="warning" label="No genres yet" className="max-w-3xl">
          <p>When the first festivals are announced, their genres are listed here.</p>
        </Notice>
      ) : (
        <ul className="grid gap-block sm:grid-cols-2 lg:grid-cols-3">
          {genres.map((genre) => {
            const count = genre.festivals?.docs?.length ?? 0
            return (
              <li key={genre.id} className="grid">
                <FramedCard title={genre.name} href={`/genres/${genre.slug}`} accent="purple" headingLevel="h2">
                  <p className="font-semibold">{count === 1 ? '1 festival' : `${count} festivals`}</p>
                  {genre.description && <p>{genre.description}</p>}
                </FramedCard>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
