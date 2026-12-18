import './visuals.css'

/** End of Reading: David Goggins's 40% rule. Hover to find the other 60. */
export function FortyPercent() {
  return (
    <p
      title="The 40% rule, David Goggins"
      className="group text-muted mt-12 flex items-center gap-4 font-mono text-xs"
    >
      <span
        aria-hidden="true"
        className="border-muted/50 block h-2 w-[72px] shrink-0 overflow-hidden rounded-[2px] border"
      >
        <span className="viz-push bg-viz-amber block h-full w-full origin-left scale-x-40" />
      </span>
      <span>when you think you&apos;re done, you&apos;re at 40%</span>
    </p>
  )
}
