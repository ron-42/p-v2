import { Link as RouterLink } from 'react-router-dom'
import type { ComponentProps, ReactNode } from 'react'

const base =
  'underline decoration-transparent decoration-1 underline-offset-[3px] transition-colors hover:decoration-current'

export function ExternalLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`${base} ${className}`}
    >
      {children}
    </a>
  )
}

export function InternalLink({
  className = '',
  ...props
}: ComponentProps<typeof RouterLink>) {
  return <RouterLink className={`${base} ${className}`} {...props} />
}
