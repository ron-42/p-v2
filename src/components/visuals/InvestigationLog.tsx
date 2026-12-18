import { useState } from 'react'
import './visuals.css'

// Made-up but realistic run. Edit freely.
const run = {
  command: ['investigate', 'checkout-api', 'p99 latency ↑'],
  steps: [
    { tool: 'logs', finding: '412 errors in 5m', took: '118ms' },
    { tool: 'traces', finding: 'slow span: db.query', took: '94ms' },
    { tool: 'k8s', finding: 'pod restarts: OOMKilled', took: '61ms' },
  ],
  conclusion: 'root cause: memory limit on checkout-api',
}

const LINE_GAP_MS = 250
const START_MS = 300

const delay = (line: number, extra = 0) => ({
  animationDelay: `${START_MS + line * LINE_GAP_MS + extra}ms`,
})

/** Hero: an agent's run log, revealed line by line once. */
export function InvestigationLog() {
  const [runId, setRunId] = useState(0)
  const last = run.steps.length + 1

  return (
    <div className="group border-border text-muted relative max-w-[26rem] border-l pl-3 font-mono text-xs leading-5">
      <p className="sr-only">
        Example of an agent investigation run, like the ones I built at
        Middleware.
      </p>

      {/* Remounting on runId restarts the CSS animations. */}
      <div key={runId} aria-hidden="true">
        <div className="viz-line flex flex-wrap gap-x-[1ch] pr-6 whitespace-nowrap sm:gap-x-[2ch]" style={delay(0)}>
          <span>› {run.command[0]}</span>
          <span>{run.command[1]}</span>
          <span className="text-viz-rose">{run.command[2]}</span>
        </div>
        {run.steps.map((step, i) => (
          <div
            key={step.tool}
            className="viz-line grid grid-cols-[2ch_8ch_1fr_auto] pl-[2ch]"
            style={delay(i + 1)}
          >
            <span className="viz-line text-viz-green" style={delay(i + 1, 150)}>
              ✓
            </span>
            <span>{step.tool}</span>
            <span>{step.finding}</span>
            <span className="opacity-60">{step.took}</span>
          </div>
        ))}
        <div className="viz-line sm:pl-[2ch]" style={delay(last)}>
          <span className="text-viz-amber">→</span> {run.conclusion}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setRunId((id) => id + 1)}
        aria-label="Replay the investigation animation"
        title="Replay"
        className="hover:text-fg absolute -top-0.5 right-0 h-6 w-6 cursor-pointer rounded opacity-0 transition-[opacity,color] group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-1 focus-visible:outline-current motion-reduce:hidden [@media(hover:none)]:opacity-60"
      >
        ↻
      </button>
    </div>
  )
}
