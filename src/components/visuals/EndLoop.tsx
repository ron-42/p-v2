import type { CSSProperties } from 'react'
import { getLenis } from '../../hooks/useSmoothScroll'
import './visuals.css'

const turn = {
  '--viz-turn': '120deg',
  transformOrigin: '12px 13px',
  transitionDuration: '1.2s',
} as CSSProperties

function backToTop() {
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo({ top: 0 })
}

/** End of Home: back to top, by way of the triquetra from Dark. */
export function EndLoop() {
  return (
    <button
      type="button"
      onClick={backToTop}
      aria-label="The end is the beginning: back to top"
      title="Back to top"
      className="group text-muted hover:text-fg mx-auto flex cursor-pointer flex-col items-center gap-2 rounded p-2 font-mono text-xs transition-colors focus-visible:outline-1 focus-visible:outline-current"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Three half circles, drawn as one line with no start or end. */}
        <path
          className="viz-turn"
          style={turn}
          d="M3 18.2A9 9 0 0 1 21 18.2A9 9 0 0 1 12 2.6A9 9 0 0 1 3 18.2Z"
        />
      </svg>
      the end is the beginning
    </button>
  )
}
