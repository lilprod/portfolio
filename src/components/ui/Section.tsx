import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Container } from './Container'

interface Props {
  id: string
  title: string
  intro?: string
  /** Contenu à droite du titre (compteur, filtre…) */
  aside?: ReactNode
  /** Jeu de couleurs inversé (Contact + pied de page) */
  invert?: boolean
  className?: string
  children: ReactNode
}

/**
 * Section : très grand titre qui se resserre en arrivant à l'écran.
 * Le point à gauche du titre est une étape du rail de défilement (ScrollRail) : la requête y passe.
 */
export function Section({ id, title, intro, aside, invert = false, className = '', children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 45%'] })
  const scale = useTransform(enter, [0, 1], [1.18, 1])
  const x = useTransform(enter, [0, 1], ['6%', '0%'])
  const opacity = useTransform(enter, [0, 0.6], [0, 1])

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative overflow-x-clip py-24 sm:py-28 lg:py-36 ${invert ? 'inverse' : ''} ${className}`}
    >
      <Container>
        <div ref={ref} className="relative">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <motion.h2
              id={`${id}-title`}
              data-rail-stop={id}
              style={reduce ? undefined : { scale, x, opacity }}
              className="type-h2 origin-bottom-left text-[clamp(3.5rem,14vw,9.5rem)] will-change-transform"
            >
              {title}
            </motion.h2>
            {aside}
          </div>
          {intro && <p className="mt-6 max-w-[58ch] text-lg text-muted sm:text-xl">{intro}</p>}
        </div>
        <div className="mt-12 sm:mt-16">{children}</div>
      </Container>
    </section>
  )
}
