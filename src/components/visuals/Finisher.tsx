import './visuals.css'

/** End of Projects: MS Dhoni's winning six, 2 April 2011. */
export function Finisher() {
  return (
    <p
      title="MS Dhoni's winning six, World Cup final 2011. Commentary by Ravi Shastri."
      className="group text-muted flex items-center gap-4 font-mono text-xs"
    >
      {/* The helicopter shot: bat, its follow-through, and the ball going. */}
      <svg
        width="72"
        height="36"
        viewBox="0 0 72 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        aria-hidden="true"
        className="shrink-0"
      >
        <path className="opacity-50" d="M24 25A11 11 0 1 1 22 8" />
        <path d="M14 17L17 20" />
        <path className="stroke-viz-blue" strokeWidth="3" d="M18.5 21.5L25 28" />
        <path className="viz-flow" d="M29 27C38 10 52 4 65 5" />
        <circle className="fill-viz-amber" stroke="none" cx="68" cy="5.5" r="2.5" />
      </svg>
      <span>dhoni finishes off in style</span>
    </p>
  )
}
