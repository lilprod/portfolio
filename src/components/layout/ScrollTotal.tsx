import { useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { useI18n } from '../../i18n'

/**
 * Indicateur de lecture façon « total » de grand livre :
 * un filet d'accent sous l'en-tête et, sur grand écran, un total souligné deux fois.
 */
export function ScrollTotal() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })
  const [pct, setPct] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.round(v * 100)
    setPct((p) => (p === next ? p : next))
  })

  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed inset-x-0 top-16 z-40 h-[2px] origin-left bg-accent"
        />
      )}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-5 right-5 z-30 hidden min-w-[8.5rem] rounded-[2px] border border-line bg-surface px-4 py-2.5 text-sm transition-[opacity,translate] duration-300 lg:block ${
          pct > 3 ? 'opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-muted">{t.progress.label}</span>
          <span className="num border-b-[3px] border-double border-accent pb-0.5 font-semibold">
            {String(pct).padStart(3, ' ')} %
          </span>
        </div>
      </div>
    </>
  )
}
