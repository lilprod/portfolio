import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { useI18n } from '../../i18n'
import { ArrowUpIcon } from '../ui/icons'

const R = 20

/**
 * Bouton « haut de page » : apparaît après un écran de défilement,
 * avec un anneau orange qui suit la progression de lecture.
 */
export function ScrollTopButton() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > window.innerHeight * 0.9))

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
          aria-label={t.footer.top}
          title={t.footer.top}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
          className="group fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-line bg-bg/85 text-ink shadow-[0_12px_30px_-12px_rgb(12_12_11/0.45)] backdrop-blur-md transition-colors hover:border-line-strong hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow sm:bottom-7 sm:right-7"
        >
          <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
            <motion.circle
              cx="24"
              cy="24"
              r={R}
              fill="none"
              stroke="var(--glow)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUpIcon className="size-[18px] transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
