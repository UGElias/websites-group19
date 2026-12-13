// The home page. It shows what a user comes to do: find a festival and book a ticket. Everything on
// it comes from the records editors keep in /admin (the home page's title and intro, the festival,
// and the pricing rule in the Site facts global), never from a copy typed here, so a fact changed in
// /admin is right on every page at once.
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { Badge } from '@/components/ui/badge'
import { SITE_NAME } from '@/content/campus-cycle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

// Read the database on every visit, never once while the site is built: editors' changes then show
// at once, and the build needs no database.
export const dynamic = 'force-dynamic'

// The home page's picture, from the media library. To use another one, upload it in /admin and put
// its file name here.
const HOME_IMAGE = 'workshop-tools'

export default async function HomePage() {
  const payload = await getPayload({ config })
  // One after the other, not all at once: simple to read, and quick enough for a page this small.
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: HOME_IMAGE } }, limit: 1 })).docs[0]
  // The newest festival: the one a user can book now. (Festivals are stored in `clinics`.)
  const festival = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 1 })).docs[0]
  // The facts several pages share, such as the pricing rule (src/globals/SiteFacts.ts).
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={imageFrom(picture)}
        actions={
          <ButtonLink href="/festivals" size="lg">
            Festivals
          </ButtonLink>
        }
      />

      <section aria-labelledby="next-festival" className="grid gap-block">
        <div className="framed grid content-start gap-4 p-6 offset-coral sm:p-8">
          <Badge tone="coral">Book now</Badge>
          <h2 id="next-festival" className="text-2xl">Festivals coming soon</h2>
          {festival ? (
            <>
              <p className="font-semibold">{festival.name} · {formatWhen(festival)}</p>
              <p>{festival.summary}</p>
              <ButtonLink href={`/festivals/${festival.slug}`} className="w-fit">Book a ticket</ButtonLink>
            </>
          ) : (
            <>
              <p className="font-semibold">The first festivals are announced soon</p>
              <p>When they are, you can book your ticket here.</p>
            </>
          )}
        </div>
        {facts.pricingRule && (
          <Notice>
            <p>{facts.pricingRule}</p>
          </Notice>
        )}
      </section>
    </div>
  )
}
