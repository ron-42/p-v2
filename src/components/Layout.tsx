import { Suspense } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ThemeToggle } from './ThemeToggle'
import { PageLoader } from './PageLoader'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/writing', label: 'Writing', end: false },
  { to: '/books', label: 'Books', end: false },
  { to: '/photos', label: 'Photos', end: false },
]

const pageVariants = {
  initial: { opacity: 0, y: 6 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.1, ease: 'easeIn' as const },
  },
}

export function Layout() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return (
    <div className="mx-auto flex min-h-dvh max-w-[680px] flex-col px-5 sm:px-6">
      <header className="flex items-center justify-between gap-4 py-8">
        <nav className="flex items-center gap-5 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'transition-colors hover:text-fg',
                  isActive ? 'text-fg font-medium' : 'text-muted',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <ThemeToggle />
      </header>

      <main className="flex-1 pb-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            variants={reduceMotion ? undefined : pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            style={{ willChange: 'opacity, transform' }}
          >
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="text-muted border-border border-t py-8 text-sm">
        <span>© {new Date().getFullYear()} Ronak Bhalgami</span>
      </footer>
    </div>
  )
}
