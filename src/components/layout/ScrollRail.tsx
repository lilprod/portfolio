import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

const H = 280

/**
 * Rail de défilement : la page est un parcours de requête.
 * Un paquet lumineux descend le rail au fil de la lecture ; chaque section est une étape qui s'allume à son passage.
 * Grand écran : rail vertical dans la gouttière gauche. Petit écran : trait fin sous l'en-tête.
 */
export function ScrollRail() {
  const reduce = useReducedMotion()
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 })
  const y = useTransform(p, [0, 1], [0, H])
  const [stops, setStops] = useState<number[]>([])
  const [reached, setReached] = useState(0)

  useEffect(() => {
    const compute = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max <= 0) return setStops([])
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rail-stop]'))
      setStops(
        els.map((el) => {
          const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.5
          return Math.min(1, Math.max(0, top / max))
        }),
      )
    }
    const id = window.setTimeout(compute, 300)
    const ro = new ResizeObserver(compute)
    ro.observe(document.body)
    return () => {
      window.clearTimeout(id)
      ro.disconnect()
    }
  }, [pathname])

  useMotionValueEvent(scrollYProgress, 'change', (v) => setReached(Math.round(v * 400) / 400))

  if (reduce) return null
  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: p }}
        className="pointer-events-none fixed inset-x-0 top-16 z-40 h-px origin-left bg-glow lg:hidden"
      />
      <div aria-hidden="true" className="pointer-events-none fixed left-[max(0.875rem,calc((100vw-90rem)/2-1.5rem))] top-1/2 z-30 hidden -translate-y-1/2 lg:block" style={{ height: H }}>
        <span className="absolute left-0 top-0 h-full w-px bg-line" />
        <motion.span style={{ scaleY: p }} className="absolute left-0 top-0 h-full w-px origin-top bg-glow" />
        {stops.map((s, i) => (
          <span
            key={i}
            className={`absolute -left-[3px] size-[7px] rounded-full border transition-colors duration-300 ${
              reached >= s - 0.002 ? 'border-glow bg-glow' : 'border-line-strong bg-bg'
            }`}
            style={{ top: s * H - 3.5 }}
          />
        ))}
        <motion.span style={{ y }} className="absolute -left-[11px] -top-[11px] size-[23px] rounded-full">
          <span className="halo absolute inset-0 rounded-full" />
          <span className="absolute left-1/2 top-1/2 size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow" />
        </motion.span>
      </div>
    </>
  )
}
