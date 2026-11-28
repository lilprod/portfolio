import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Container } from './Container'

interface Props {
  id: string
  title: string
  intro?: string
  /** Contenu à droite du titre (compteur, filtre…) */
  aside?: ReactNode
  children: ReactNode
}

/** Section : grand titre condensé, puis un filet qui se trace au défilement (comme un total souligné) */
export function Section({ id, title, intro, aside, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 45%'] })
  // Le titre arrive large et léger, puis se resserre à sa taille en approchant du haut
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 50%'] })
  const scale = useTransform(enter, [0, 1], [1.22, 1])
  const x = useTransform(enter, [0, 1], ['6%', '0%'])
  const opacity = useTransform(enter, [0, 0.7], [0.15, 1])

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="overflow-x-clip py-24 sm:py-32 lg:py-36">
      <Container>
        <div ref={ref} className="relative pb-6 sm:pb-8">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <motion.h2
              id={`${id}-title`}
              style={reduce ? undefined : { scale, x, opacity }}
              className="type-h2 origin-bottom-left text-[clamp(2.75rem,8vw,5.5rem)] will-change-transform"
            >
              {title}
            </motion.h2>
            {aside}
          </div>
          {intro && <p className="mt-5 max-w-[58ch] text-lg text-muted">{intro}</p>}
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full bg-line" />
          <motion.span
            aria-hidden="true"
            style={reduce ? undefined : { scaleX: scrollYProgress }}
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-accent"
          />
        </div>
        <div className="mt-10 sm:mt-14">{children}</div>
      </Container>
    </section>
  )
}
