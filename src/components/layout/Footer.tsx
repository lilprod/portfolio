import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { useLomeTime } from '../../lib/clock'
import { Container } from '../ui/Container'
import { ArrowUpIcon } from '../ui/icons'

/**
 * Pied de page : la fin du parcours de la requête. Le nom se pose sur une ligne d'horizon
 * d'où monte une lueur orange, la même lumière que les paquets du hero.
 */
export function Footer() {
  const { t, lang } = useI18n()
  const { pathname } = useLocation()
  const time = useLomeTime(lang)
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const glowY = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])
  const glowO = useTransform(scrollYProgress, [0, 1], [0.2, 1])
  const nameX = useTransform(scrollYProgress, [0, 1], ['-5%', '0%'])

  // Sur l'accueil, la section Contact (inversée) précède : on continue sans couture
  const joined = pathname === '/'

  return (
    <footer ref={ref} className={`inverse ${joined ? '' : 'mt-24'}`}>
      <div className="relative isolate overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { y: glowY, opacity: glowO }}
          className="pointer-events-none absolute -bottom-[60%] left-1/2 -z-10 h-[140%] w-[120%] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--glow)_62%,transparent),color-mix(in_srgb,var(--glow-deep)_22%,transparent)_45%,transparent)]"
        />
        <Container className="pt-10 sm:pt-16">
          <motion.p
            aria-hidden="true"
            style={reduce ? undefined : { x: nameX }}
            className="type-display select-none pb-[0.06em] text-[clamp(4.5rem,23vw,21rem)] leading-[0.8] text-ink"
          >
            Kossigan
          </motion.p>
        </Container>
      </div>
      <div className="relative border-t border-line bg-bg">
        <Container className="flex flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:py-8">
          <p>
            © <span className="num">{new Date().getFullYear()}</span> {profile.name}
          </p>
          <p className="flex items-center gap-2 text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-glow" />
            {t.footer.local} <span className="num font-mono text-ink">{time}</span>
          </p>
          <p className="text-muted">{t.footer.built}</p>
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0 })}
            className="inline-flex min-h-11 items-center gap-2 font-medium text-ink hover:text-accent"
          >
            <ArrowUpIcon className="size-4" />
            {t.footer.top}
          </Link>
        </Container>
      </div>
    </footer>
  )
}
