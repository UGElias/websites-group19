// What this is: the big opening of the home page: a short line above the title (the tagline), the
// title, one or two sentences, the main actions and a photo. No slideshow: one clear message and the
// two things a user comes to do. On a phone the photo goes below the text.
//
// What to change for your own site: the TAGLINE below. The title, text and photo come from the home
// page's record and the media library in /admin; the actions from src/app/(site)/page.tsx.
import Image from 'next/image'
import type { ReactNode } from 'react'
import { FloatingSpeaker } from './FloatingSpeaker'

// W4: put your own name in this tagline
const TAGLINE = 'Music festivals in Belgium · a site by the SoundGate team'

type HeroProps = {
  title: string
  text?: string | null
  actions?: ReactNode
  image?: { src: string; alt: string; width: number; height: number } | null
  // A picture made in code, such as the logo. When it is given, it takes the place of the photo.
  figure?: ReactNode
}

export function Hero({ title, text, actions, image, figure }: HeroProps) {
  return (
    <section className="grid items-center gap-block stage-light rounded-panel p-6 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:p-14">
      <div className="grid gap-5">
        <p className="text-sm font-bold tracking-[0.08em] text-ink-soft uppercase">{TAGLINE}</p>
        <div className="flex items-center gap-2 sm:gap-4">
          <h1 className="min-w-0 text-4xl">{title}</h1>
          <FloatingSpeaker className="w-20 shrink-0 sm:w-28" />
        </div>
        {text && <p className="max-w-[46ch] text-lg">{text}</p>}
        {actions && <div className="mt-2 flex flex-wrap gap-3">{actions}</div>}
      </div>
      {figure ? (
        // The same frame and offset as the photo, so the logo fits the course's look.
        <div className="framed relative aspect-[4/3] overflow-hidden offset-purple [--offset-size:10px]">
          {figure}
        </div>
      ) : image && (
        // The frame and its solid offset are the course's look for a featured picture.
        <div className="framed relative aspect-[4/3] overflow-hidden offset-yellow [--offset-size:10px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 34rem, 100vw"
            className="object-cover"
          />
        </div>
      )}
    </section>
  )
}
