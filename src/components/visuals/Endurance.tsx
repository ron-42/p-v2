import './visuals.css'

const modules = Array.from({ length: 12 }, (_, i) => i * 30)

/**
 * Loader: the Endurance from Interstellar, spinning as in the docking scene.
 * Fades in after a short delay, so fast loads never flash it.
 */
export function Endurance({
  size = 56,
  caption = false,
  className = 'text-muted',
}: {
  size?: number
  caption?: boolean
  className?: string
}) {
  return (
    <div
      role="status"
      title="Endurance, Interstellar"
      className={`viz-late flex flex-col items-center gap-4 ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 56 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
        className="viz-spin"
      >
        <circle cx="28" cy="28" r="22" opacity="0.5" />
        <path d="M28 9v14M28 33v14" opacity="0.5" />
        <rect x="23" y="23" width="10" height="10" rx="1.5" />
        {modules.map((angle) => (
          <rect
            key={angle}
            x="24.5"
            y="2.5"
            width="7"
            height="7"
            rx="1"
            transform={`rotate(${angle} 28 28)`}
            className={angle === 0 ? 'fill-viz-amber' : 'fill-current'}
            stroke="none"
          />
        ))}
      </svg>
      {caption ? (
        <p className="text-center font-mono text-xs leading-relaxed">
          docking… it&apos;s not possible.
          <br />
          no, it&apos;s necessary.
          <span className="sr-only"> Loading</span>
        </p>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </div>
  )
}
