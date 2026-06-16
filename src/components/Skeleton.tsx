/** Minimal shadcn-style skeleton placeholder with a pulse animation. */
export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-muted/15 animate-pulse rounded-md ${className}`}
    />
  )
}
