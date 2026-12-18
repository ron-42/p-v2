import './visuals.css'

/** End of Experience: Tyler Durden's reminder, with the soap. */
export function Soap() {
  return (
    <p
      title="Tyler Durden, Fight Club"
      className="group text-muted mt-10 flex items-center gap-4 font-mono text-xs"
    >
      <svg
        width="44"
        height="30"
        viewBox="0 0 44 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          className="fill-viz-rose/15 stroke-viz-rose"
          x="1"
          y="10"
          width="36"
          height="19"
          rx="6"
        />
        <rect className="stroke-viz-rose/50" x="5" y="14" width="28" height="11" rx="3.5" />
        {/* Bubbles, which rise on hover. */}
        <g className="viz-step">
          <circle cx="35" cy="7" r="2.5" />
          <circle cx="40.5" cy="11" r="1.5" />
          <circle cx="29.5" cy="5" r="1" />
        </g>
      </svg>
      <span>you are not your job</span>
    </p>
  )
}
