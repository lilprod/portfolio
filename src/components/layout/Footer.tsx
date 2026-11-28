import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { Container } from '../ui/Container'
import { ArrowUpIcon } from '../ui/icons'

/** Pied de page : le coucher du soleil. Le disque descend derrière le nom à mesure qu'on arrive en bas. */
export function Footer() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const sunY = useTransform(scrollYProgress, [0, 1], ['-30%', '22%'])
  const nameX = useTransform(scrollYProgress, [0, 1], ['-6%', '0%'])

  // Sur l'accueil, la section Contact (inversée) précède : on continue sans couture
  const joined = pathname === '/'

  return (
    <footer ref={ref} className={`dusk ${joined ? '' : 'mt-24'}`}>
      {/* Le nom et le soleil couchant ; la barre du bas est l'horizon */}
      <div className="relative isolate overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { y: sunY }}
          className="pointer-events-none absolute bottom-0 right-[6%] -z-10 size-[min(80vw,34rem)] translate-y-1/2 rounded-full bg-cast"
        />
        <Container className="pt-10 sm:pt-16">
          <motion.p
            aria-hidden="true"
            style={reduce ? undefined : { x: nameX }}
            className="type-display cast-text select-none pb-[0.04em] text-[clamp(4.5rem,24vw,22rem)] leading-[0.78] text-ink"
          >
            Kossigan
          </motion.p>
        </Container>
      </div>
      <div className="relative border-t-2 border-ink bg-bg">
        <Container className="flex flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:py-8">
          <p>
            © <span className="num">{new Date().getFullYear()}</span> {profile.name}
          </p>
          <p className="text-muted">{t.footer.built}</p>
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0 })}
            className="inline-flex min-h-11 items-center gap-2 font-bold text-ink hover:text-accent"
          >
            <ArrowUpIcon className="size-4" />
            {t.footer.top}
          </Link>
        </Container>
      </div>
    </footer>
  )
}
