import { motion } from 'framer-motion'

/**
 * Minimal loader for lazy routes. The short delay keeps it from flashing on
 * fast chunk loads, so instant navigations stay clean.
 */
export function PageLoader() {
  return (
    <div className="flex justify-center py-24">
      <motion.span
        aria-label="Loading"
        role="status"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.2 }}
        className="border-muted/30 border-t-fg h-5 w-5 animate-spin rounded-full border-2"
      />
    </div>
  )
}
