'use client'

// What this is: a helper without anything to see. It measures how high the header is and puts that
// height in the CSS variable --header-height on the page.
//
// Why: the header stays at the top of the window while the user scrolls (see Header.tsx). When a
// keyboard user presses Tab, or follows a link to a part of a page, the browser scrolls the next item
// into view, but without help it could put that item right under the header, hidden. globals.css uses
// --header-height to tell the browser to keep that much room free at the top.
//
// The height is measured, not typed in, because it changes: on a phone the menu wraps onto more rows,
// and a logged-in member's name makes it taller too. Without JavaScript, globals.css uses a safe guess.
import { useEffect } from 'react'

export function HeaderHeight({ headerId }: { headerId: string }) {
  useEffect(() => {
    const header = document.getElementById(headerId)
    if (!header) return
    const root = document.documentElement
    // Measure now, and again whenever the header's size changes (a narrower window, a new row).
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--header-height', `${header.offsetHeight}px`)
    })
    observer.observe(header)
    return () => observer.disconnect()
  }, [headerId])

  return null
}
