import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { experience, type ExperienceEntry } from '../../data/resume'
import './visuals.css'

// Shared time axis: first role's start month → today, in fractional months.
const today = new Date()
const axisStart = Math.min(...experience.map((job) => job.start))
const axisEnd =
  today.getFullYear() * 12 + today.getMonth() + today.getDate() / 31

const percent = (month: number) =>
  ((month - axisStart) / (axisEnd - axisStart)) * 100

const ticks = [{ label: String(Math.floor(axisStart / 12)), at: 0 }]
for (let y = Math.floor(axisStart / 12) + 1; y * 12 < axisEnd; y++) {
  // Leave room for the "now" label at the right edge.
  if (percent(y * 12) < 88) ticks.push({ label: String(y), at: percent(y * 12) })
}

// One tint per role, in résumé order. Full class names so Tailwind finds them.
const tints = [
  'bg-viz-blue/60 group-hover:bg-viz-blue',
  'bg-viz-violet/60 group-hover:bg-viz-violet',
  'bg-viz-teal/60 group-hover:bg-viz-teal',
]

function TraceAxis() {
  return (
    <div className="border-border text-muted relative mb-5 h-6 border-b font-mono text-xs">
      {ticks.map((tick) => (
        <span
          key={tick.label}
          className="border-border absolute bottom-0 h-full border-l pl-1.5"
          style={{ left: `${tick.at}%` }}
        >
          {tick.label}
        </span>
      ))}
      <span className="border-border absolute right-0 bottom-0 h-full border-r pr-1.5">
        now
      </span>
    </div>
  )
}

/**
 * Experience: one role as a span in a trace waterfall. Put it inside a `group`
 * row so hovering the row strengthens the bar. Pass `axis` on the first row.
 */
export function TraceSpan({
  job,
  axis = false,
}: {
  job: ExperienceEntry
  axis?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const drawn = useInView(ref, { once: true, amount: 0.8 })

  // Mid-month to mid-month, so back-to-back roles meet instead of overlapping.
  const left = percent(job.start + 0.5)
  const right = percent(job.end + 0.5)

  return (
    // The right padding is the gutter for the last duration label.
    <div ref={ref} aria-hidden="true" className="pr-10">
      {axis && <TraceAxis />}
      <div className="relative mb-2.5 h-4">
        <div
          data-drawn={drawn}
          className={`viz-span absolute top-[5px] h-1.5 origin-left rounded-[2px] ${tints[experience.indexOf(job) % tints.length]}`}
          style={{ left: `${left}%`, width: `${right - left}%` }}
        />
        <span
          className="text-muted absolute top-0 pl-2 font-mono text-xs leading-4"
          style={{ left: `${right}%` }}
        >
          {job.end - job.start + 1}mo
        </span>
      </div>
    </div>
  )
}
