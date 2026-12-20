import { Suspense, useState } from 'react'
import { NavLink, useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { scrollToTop } from '../hooks/useSmoothScroll'
import { ThemeToggle } from './ThemeToggle'
import { Endurance } from './visuals/Endurance'
import { StatusLine } from './visuals/StatusLine'
import { books, photos, writingPosts } from '../lib/content'

// Content sections only appear in the nav once they have something in them.
const navItems = [
  { to: '/', label: 'Home', end: true, show: true },
  { to: '/projects', label: 'Projects', end: false, show: true },
  {
    to: '/writing',
    label: 'Writing',
    end: false,
    show: writingPosts.length > 0,
  },
  { to: '/reading', label: 'Reading', end: false, show: books.length > 0 },
  { to: '/gallery', label: 'Gallery', end: false, show: photos.length > 0 },
].filter((item) => item.show)

const pageVariants = {
  initial: { opacity: 0, y: 6 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.12, ease: 'easeOut' as const },
  },
}

function navLinkClass({ isActive }: { isActive: boolean }) {
  return [
    'transition-colors hover:text-fg',
    isActive ? 'text-fg font-medium' : 'text-muted',
  ].join(' ')
}

export function Layout() {
  const location = useLocation()
  // An element, not <Outlet />: the page that is fading out keeps its own
  // content. <Outlet /> would switch to the new page before the fade.
  const page = useOutlet()
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="mx-auto flex min-h-dvh max-w-[680px] flex-col px-5 sm:px-6">
      <header className="py-8">
        <div className="flex items-center justify-between gap-3">
          {/* Desktop nav */}
          <nav className="hidden items-center gap-x-5 text-sm sm:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="text-muted hover:text-fg -ml-2 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded transition-colors sm:hidden"
          >
            {menuOpen ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>

          <div className="shrink-0">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile expandable nav */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              id="mobile-nav"
              key="mobile-nav"
              initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={
                reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }
              }
              exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden sm:hidden"
            >
              <ul className="flex flex-col gap-0.5 pt-4 text-sm">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `block py-1.5 ${navLinkClass({ isActive })}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 pb-16">
        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={scrollToTop}
        >
          <motion.div
            key={location.pathname}
            variants={reduceMotion ? undefined : pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            style={{ willChange: 'opacity, transform' }}
          >
            <Suspense
              fallback={
                <div className="flex justify-center py-24">
                  <Endurance size={72} caption />
                </div>
              }
            >
              {page}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-border border-t py-8">
        <StatusLine />
      </footer>
    </div>
  )
}
