import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/** Progression de lecture : un trait latérite sous l'en-tête, comme l'ombre qui avance dans la journée */
export function ScrollTotal() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  if (reduce) return null
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-16 z-40 h-[3px] origin-left bg-cast"
    />
  )
}
