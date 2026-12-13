// One genre, /genres/<slug>: the other side of the many-to-many between festivals and genres. It
// lists every festival of this genre, read through the join on genres (src/collections/Genres.ts).
// Each festival's page links here from its list of genres.
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findGenre = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'genres',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    // At most 100 festivals, by name: plenty for one genre on this site.
    joins: { festivals: { limit: 100, sort: 'name' } },
  })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const genre = await findGenre((await params).slug)
  return genre ? { title: genre.name, description: genre.description ?? undefined } : {}
}

export default async function GenrePage({ params }: Props) {
  const genre = await findGenre((await params).slug)
  if (!genre) notFound()
  const festivals = (genre.festivals?.docs ?? []).filter((festival) => typeof festival === 'object')

  return (
    <div className="pb-6">
      <ParentLink href="/festivals" label="Festivals" current={genre.name} />
      <PageTitle title={genre.name} intro={genre.description} className="mt-3 sm:mt-4" />
      <section aria-labelledby="festivals" className="mt-block grid gap-3">
        <h2 id="festivals" className="text-2xl">
          {festivals.length === 0 ? 'No festival of this genre yet' : `${genre.name} festivals`}
        </h2>
        <ul className="grid gap-2">
          {festivals.map((festival) => (
            <li key={festival.id}>
              <Link href={`/festivals/${festival.slug}`}>{festival.name}</Link>
              <span className="text-ink-soft"> · {formatWhen(festival)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
