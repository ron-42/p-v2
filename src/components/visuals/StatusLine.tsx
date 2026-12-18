import { useSyncExternalStore } from 'react'
import './visuals.css'

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

// Interstellar: one hour on Miller's planet is seven years on Earth.
const MILLER_RATIO = 7 * 365.25 * 24
const IST_OFFSET_S = 5.5 * 60 * 60
const DAY_S = 24 * 60 * 60

/** How much of today (in India) has passed on Miller's planet, in seconds. */
const millerSeconds = (second: number) =>
  ((second + IST_OFFSET_S) % DAY_S) / MILLER_RATIO

const currentSecond = () => Math.floor(Date.now() / 1000)

/** Calls back on each second boundary, so the clock never lags. */
function onSecond(callback: () => void) {
  let timer = 0
  const schedule = () => {
    timer = window.setTimeout(() => {
      callback()
      schedule()
    }, 1000 - (Date.now() % 1000))
  }
  schedule()
  return () => clearTimeout(timer)
}

/** Footer: a health check, and the time on two planets. */
export function StatusLine() {
  // The prerendered page has no clock value; the browser fills it in.
  const second = useSyncExternalStore(onSecond, currentSecond, () => null)
  const time = second === null ? '--:--:--' : clock.format(second * 1000)
  // Six decimals: one second here moves it by about 0.000016s there.
  const miller =
    second === null ? '-.------' : millerSeconds(second).toFixed(6)

  return (
    <div className="text-muted space-y-1 font-mono text-xs">
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
        <span>
          <span
            aria-hidden="true"
            className="viz-breathe bg-viz-green mr-1.5 inline-block h-1 w-1 rounded-full align-middle"
          />
          [ok] ronak bhalgami · living on earth · uptime 99.9%{' '}
          <span
            lang="la"
            title="Latin: nothing is perfect. There is beauty in imperfection."
            className="opacity-70"
          >
            (nihil perfectum)
          </span>
        </span>
        {/* One year ahead on purpose: living in the future. */}
        <span suppressHydrationWarning>© {new Date().getFullYear() + 1}</span>
      </div>
      <p
        title="Interstellar: one hour on Miller's planet is seven years on Earth. This is how much of today has passed there."
        className="opacity-70"
      >
        time is relative: {time} IST here, {miller}s on miller&apos;s planet
      </p>
    </div>
  )
}
