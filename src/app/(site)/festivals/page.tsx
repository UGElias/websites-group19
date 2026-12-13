// The festivals, /festivals, with a filter in the address: /festivals?equipment=<slug> lists only
// the festivals that have that equipment. The filter is a plain form that sends with GET, so it
// works without JavaScript, the Back button returns to it, and a filtered list can be bookmarked or
// shared.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// The page's picture, from the media library. To use another one, upload it in /admin and put its
// file name here.
const FESTIVALS_IMAGE = 'clinic-tools'

export const metadata: Metadata = {
  title: 'Festivals',
  description: 'The festivals on SoundGate: pick one and book a ticket for a festival day.',
}

// The address's ?equipment=... (Next.js passes it; a test may call the page without it).
type Props = { searchParams?: Promise<{ equipment?: string }> }

export default async function FestivalsPage({ searchParams }: Props = {}) {
  const { equipment = '' } = (await searchParams) ?? {}
  const payload = await getPayload({ config })
  // The choices for the filter, and the one chosen (none when the address names no known equipment).
  const choices = (await payload.find({ collection: 'equipment', sort: 'name', depth: 0, limit: 100 })).docs
  const chosen = choices.find((item) => item.slug === equipment)
  const festivals = (
    await payload.find({
      collection: 'clinics',
      where: chosen ? { equipment: { in: [chosen.id] } } : {},
      sort: 'name',
      depth: 0,
      limit: 100,
    })
  ).docs
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: FESTIVALS_IMAGE } }, limit: 1 })).docs[0]

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Festivals" intro="Choose a festival, then book a ticket for one of its days on its page." image={imageFrom(picture)} />

      <form method="get" className="flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <Label htmlFor="equipment">Equipment</Label>
          <NativeSelect id="equipment" name="equipment" defaultValue={chosen?.slug ?? ''}>
            <NativeSelectOption value="">Any equipment</NativeSelectOption>
            {choices.map((item) => (
              <NativeSelectOption key={item.id} value={item.slug}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <Button type="submit">Show festivals</Button>
      </form>

      {/* role="status": a screen reader reads out how many festivals the filter left. */}
      <p role="status" className="font-semibold">
        {chosen ? `Festivals with ${chosen.name}: ${festivals.length}` : `All festivals: ${festivals.length}`}
      </p>

      {festivals.length === 0 && !chosen ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">Festivals coming soon</p>
          <p>When the first festival is announced, you can book your ticket from this page.</p>
        </Notice>
      ) : festivals.length === 0 ? (
        <Notice tone="warning" label="No festival" className="max-w-3xl">
          <p>No festival matches this filter.</p>
          <ButtonLink href="/festivals" variant="secondary" className="mt-2 w-fit">Show all festivals</ButtonLink>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {festivals.map((festival) => (
            <li key={festival.id} className="grid">
              <FramedCard title={festival.name} href={`/festivals/${festival.slug}`} accent="coral" headingLevel="h2">
                <p className="font-semibold">{formatWhen(festival)}</p>
                <p>{festival.summary}</p>
                <ButtonLink href={`/festivals/${festival.slug}`} className="w-fit">Book a ticket</ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
