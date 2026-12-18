import './visuals.css'

/** Skills: TARS's settings from Interstellar, with TARS. A list item. */
export function TarsSettings() {
  return (
    <li className="group leading-relaxed" title="TARS, Interstellar">
      <span className="text-fg font-medium">Settings:</span>{' '}
      <span className="text-muted">honesty 90%, humor 75%</span>
      {/* Four slabs; on hover the outer pair steps forward. */}
      <svg
        width="17"
        height="22"
        viewBox="0 0 17 22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
        className="text-muted ml-3 inline-block align-middle"
      >
        <path className="viz-step" d="M.5 3.5h4v15h-4zM12.5 3.5h4v15h-4z" />
        <path d="M4.5 3.5h4v15h-4zM8.5 3.5h4v15h-4z" />
        <path className="stroke-viz-blue" d="M6 7.5h5" />
      </svg>
    </li>
  )
}
