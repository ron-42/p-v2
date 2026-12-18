import './visuals.css'

// Both ends squeeze towards the middle.
const lines = [3, 10, 17, 24, 31]
  .map((y) => {
    const mid = 17 + (y - 17) * 0.25
    return `M2 ${y}C16 ${y} 20 ${mid} 31 ${mid}M70 ${y}C56 ${y} 52 ${mid} 41 ${mid}`
  })
  .join('')

/** End of Gallery: Pied Piper's compression, from Silicon Valley. */
export function MiddleOut() {
  return (
    <p
      title="Pied Piper, Silicon Valley"
      className="group text-muted mt-12 flex items-center gap-4 font-mono text-xs"
    >
      <svg
        width="72"
        height="34"
        viewBox="0 0 72 34"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeLinecap="round"
        aria-hidden="true"
        className="shrink-0"
      >
        <path className="viz-flow opacity-60" d={lines} />
        <rect
          className="fill-viz-green/20 stroke-viz-green"
          strokeWidth="1"
          x="32"
          y="12"
          width="8"
          height="10"
          rx="1.5"
        />
      </svg>
      <span>photos compressed middle-out, weissman score 5.2</span>
    </p>
  )
}
