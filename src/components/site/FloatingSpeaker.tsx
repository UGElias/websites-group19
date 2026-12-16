// What this is: a small speaker in the shape of a gate that floats beside the title on the home page.
// When the mouse is on it, it stops floating, its cones beat and sound waves come out of its sides.
//
// It is only decoration, so screen readers skip it (aria-hidden). The movement is CSS only, so it works
// without JavaScript, and "motion-safe" leaves it still for anyone who asked their computer for less
// movement. The animations themselves are in globals.css.
import { cn } from '@/lib/utils'

// A cone must grow from its own middle, not from the corner of the drawing.
const CONE = 'origin-center [transform-box:fill-box] motion-safe:group-hover:animate-beat'
const WAVE = 'opacity-0 group-hover:opacity-100 motion-safe:group-hover:animate-wave'

export function FloatingSpeaker({ className }: { className?: string }) {
  return (
    // The mouse is watched on this box, which stands still: on the moving drawing, the edge would slip
    // away from under the mouse and the effect would switch on and off.
    <div aria-hidden="true" className={cn('group', className)}>
      <svg viewBox="0 0 128 124" className="w-full">
        <ellipse cx="64" cy="118" rx="26" ry="4" className="fill-canvas/50" />
        <g className="motion-safe:animate-float motion-safe:group-hover:[animation-play-state:paused]">
          <path d="M32 102V46a32 32 0 0 1 64 0v56a4 4 0 0 1-4 4H36a4 4 0 0 1-4-4Z" className="fill-yellow" />
          <circle cx="64" cy="38" r="7" className={cn('fill-canvas', CONE)} />
          <g className={CONE}>
            <circle cx="64" cy="75" r="20" className="fill-canvas" />
            <circle cx="64" cy="75" r="8" className="fill-yellow" />
          </g>
          <g fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-yellow">
            <path d="M21 63q-6 12 0 24M107 63q6 12 0 24" className={WAVE} />
            <path d="M11 56q-10 19 0 38M117 56q10 19 0 38" className={cn(WAVE, '[animation-delay:150ms]')} />
          </g>
        </g>
      </svg>
    </div>
  )
}
