'use client'
// What this is: the SoundGate logo, drawn as an SVG picture in code. A gate (an arch) with the bars of
// a sound meter inside it: "sound" and "gate" in one picture. Below it the name, SOUND in white and
// GATE in mint.
//
// Why it is code and not a photo: it stays sharp at every size, needs no upload in /admin, and takes
// its colours from the design tokens in src/app/(site)/globals.css (fill-mint, stroke-ink, ...), so
// a colour changed there changes the logo too.
//
// It is interactive: with the mouse on it, the bars of the sound meter jump like a meter following
// the music, and when the mouse leaves, the jumping fades out. A click (or Enter or Space with the
// keyboard) turns the music "on": the bars keep
// jumping and the gate lights up in mint. A second click turns it off again. It makes no real
// sound: a page that suddenly plays music surprises users. That is why the logo is a button, and
// why this file runs in the browser ('use client'): it has to remember whether the music is on.
// The jumping itself is CSS (the `equalize` animation in globals.css), and "motion-safe" leaves the
// bars still for anyone who asked for less movement.
import { useState } from 'react'
import { cn } from '@/lib/utils'

// The bars of the sound meter, from left to right: how tall each one is and its colour class.
const BARS = [
  { height: 34, colour: 'fill-mint' },
  { height: 58, colour: 'fill-yellow' },
  { height: 82, colour: 'fill-coral' },
  { height: 100, colour: 'fill-purple-tint' },
  { height: 76, colour: 'fill-coral' },
  { height: 52, colour: 'fill-yellow' },
  { height: 30, colour: 'fill-mint' },
]

// Each bar jumps at its own speed and a little later than the one before, so the meter looks alive
// instead of seven bars moving as one.
const BAR_TIMING = ['0.8s', '1.1s', '0.7s', '1s', '0.75s', '1.2s', '0.9s']

// Where the bars stand: the floor of the gate, the left edge of the first bar, and the bar size.
const FLOOR = 196
const FIRST_BAR_X = 153
const BAR_WIDTH = 10
const BAR_STEP = 14

// A bar must grow from its own foot, not from the corner of the drawing. Its animation always runs,
// but how far it jumps comes from --equalize-amount on the button (see BUTTON): at 0 it stands still.
const BAR = 'origin-bottom [transform-box:fill-box] motion-safe:animate-equalize'

// The button sets --equalize-amount to 1 while the mouse is on it or the music is on, so the bars
// jump. The change takes 0.3s when the jumping starts and 1.2s when it stops: the base duration is
// used on the way back to 0, so the jumping fades out slowly instead of stopping at once.
const BUTTON = cn(
  'group block cursor-pointer focus-visible:[outline-offset:-8px]',
  '[transition-property:--equalize-amount] duration-1200 ease-out',
  'hover:[--equalize-amount:1] hover:duration-300 aria-pressed:[--equalize-amount:1] aria-pressed:duration-300',
)

export function SoundgateLogo({ className = '' }: { className?: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    // A real button, so it works with the keyboard and a screen reader says whether it is on
    // (aria-pressed). The focus ring sits inside the frame, because the frame cuts off what is outside.
    <button
      type="button"
      onClick={() => setPlaying(!playing)}
      aria-pressed={playing}
      aria-label="SoundGate logo: play the sound meter"
      className={cn(BUTTON, className)}
    >
      {/* aria-hidden: the button's label already says what this is, so the shapes are skipped. */}
      <svg viewBox="0 0 400 300" aria-hidden="true" className="h-full w-full">
        <rect width="400" height="300" className="fill-canvas" />

        {/* The gate: two posts with a round arch on top. It lights up in mint while the music is on. */}
        <path
          d="M130 200 V112 A70 70 0 0 1 270 112 V200"
          fill="none"
          strokeWidth="14"
          strokeLinecap="round"
          className="stroke-ink transition-colors duration-300 group-aria-pressed:stroke-mint"
        />

        {/* The sound meter inside the gate. */}
        {BARS.map((bar, index) => (
          <rect
            key={index}
            x={FIRST_BAR_X + index * BAR_STEP}
            y={FLOOR - bar.height}
            width={BAR_WIDTH}
            height={bar.height}
            rx="5"
            className={cn(bar.colour, BAR)}
            style={{ animationDuration: BAR_TIMING[index], animationDelay: `${index * -0.13}s` }}
          />
        ))}

        {/* The name. font-heading and font-black give it the site's heavy heading font. */}
        <text
          x="200"
          y="262"
          textAnchor="middle"
          fontSize="44"
          letterSpacing="3"
          className="font-heading font-black"
        >
          <tspan className="fill-ink">SOUND</tspan>
          <tspan className="fill-mint">GATE</tspan>
        </text>
      </svg>
    </button>
  )
}
