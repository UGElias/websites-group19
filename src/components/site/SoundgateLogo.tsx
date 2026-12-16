// What this is: the SoundGate logo, drawn as an SVG picture in code. A gate (an arch) with the bars of
// a sound meter inside it: "sound" and "gate" in one picture. Below it the name, SOUND in white and
// GATE in mint.
//
// Why it is code and not a photo: it stays sharp at every size, needs no upload in /admin, and takes
// its colours from the design tokens in src/app/(site)/globals.css (fill-mint, stroke-canvas, ...), so
// a colour changed there changes the logo too.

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

// Where the bars stand: the floor of the gate, the left edge of the first bar, and the bar size.
const FLOOR = 196
const FIRST_BAR_X = 153
const BAR_WIDTH = 10
const BAR_STEP = 14

export function SoundgateLogo({ className = '' }: { className?: string }) {
  return (
    // role="img" with a label: a screen reader says "SoundGate logo" once, not every shape inside.
    <svg viewBox="0 0 400 300" role="img" aria-label="SoundGate logo" className={className}>
      <rect width="400" height="300" className="fill-ink" />

      {/* The gate: two posts with a round arch on top. */}
      <path
        d="M130 200 V112 A70 70 0 0 1 270 112 V200"
        fill="none"
        strokeWidth="14"
        strokeLinecap="round"
        className="stroke-canvas"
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
          className={bar.colour}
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
        <tspan className="fill-canvas">SOUND</tspan>
        <tspan className="fill-mint">GATE</tspan>
      </text>
    </svg>
  )
}
