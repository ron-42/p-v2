import './visuals.css'

// Where each future ends up (y). The lit one is drawn separately.
const others = [3, 7, 15, 19, 23, 27, 31, 35]
const strand = (y: number) => `M2 19C30 19 40 ${y} 86 ${y}`

/** Now: Doctor Strange's count from Infinity War, as branching futures. */
export function Futures() {
  return (
    <p
      title="Doctor Strange, Avengers: Infinity War"
      className="group text-muted mt-4 flex items-center gap-4 font-mono text-xs"
    >
      <svg
        width="90"
        height="38"
        viewBox="0 0 90 38"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        aria-hidden="true"
        className="shrink-0"
      >
        <path className="opacity-30" d={others.map(strand).join('')} />
        <path className="viz-flow stroke-viz-green" strokeWidth="1" d={strand(11)} />
        <circle className="fill-viz-green" stroke="none" cx="87" cy="11" r="2" />
      </svg>
      <span>14,000,605 futures checked, 1 where it all works out</span>
    </p>
  )
}
