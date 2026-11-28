import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { ArrowDownIcon, CheckIcon, PinIcon } from '../ui/icons'

/**
 * Le seul moment orchestré de la page : une écriture de journal.
 * Les besoins sont au débit ; chaque livraison passe au crédit et l'écart descend jusqu'à 0.
 */
function JournalEntry() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const rows = t.hero.rows
  const [step, setStep] = useState(reduce ? rows.length : 0)

  useEffect(() => {
    if (reduce) {
      setStep(rows.length)
      return
    }
    const timers = rows.map((_, i) => window.setTimeout(() => setStep(i + 1), 1400 + i * 650))
    return () => timers.forEach(clearTimeout)
  }, [reduce, rows.length])

  const gap = rows.length - step
  const balanced = gap === 0

  return (
    <div aria-hidden="true" className="relative rounded-[2px] border border-line bg-surface text-[0.9375rem]">
      <div className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
        <span className="font-semibold">{t.hero.journal}</span>
        <span className="num text-sm text-muted">2018 – {new Date().getFullYear()}</span>
      </div>
      <div className="grid grid-cols-2 gap-4 border-b border-line px-4 py-2 text-sm text-muted sm:px-6">
        <span>{t.hero.debit}</span>
        <span className="border-l border-line pl-4">{t.hero.credit}</span>
      </div>
      <ol>
        {rows.map((row, i) => {
          const done = i < step
          return (
            <li key={i} className="grid grid-cols-2 gap-4 border-b border-line px-4 py-3 leading-snug sm:px-6">
              <span className={`transition-colors duration-500 ${done ? 'text-muted' : 'text-ink'}`}>{row.need}</span>
              <span className="relative border-l border-line pl-4">
                <motion.span
                  initial={false}
                  animate={done ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="block font-medium text-ink"
                >
                  {row.done}
                </motion.span>
              </span>
            </li>
          )
        })}
      </ol>
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <span className="flex items-baseline gap-3">
          <span className="text-sm text-muted">{t.hero.gap}</span>
          <span className="relative inline-block h-[1em] w-[0.7em] overflow-hidden text-[2.25rem] leading-none">
            <AnimatePresence initial={false}>
              <motion.span
                key={gap}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.3 }}
                className={`type-h2 num absolute inset-0 leading-none ${balanced ? 'text-accent' : 'text-ink'}`}
              >
                {gap}
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
        <motion.span
          initial={false}
          animate={balanced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3, delay: balanced && !reduce ? 0.2 : 0 }}
          className="inline-flex items-center gap-1.5 rounded-[2px] bg-signal px-3 py-1.5 text-sm font-semibold text-on-signal"
        >
          <CheckIcon className="size-4" />
          {t.hero.balanced}
        </motion.span>
      </div>
    </div>
  )
}

/** Lignes du nom : révélées une à une au chargement, puis écartées par le défilement */
function NameLine({
  children,
  index,
  x,
  className = '',
}: {
  children: ReactNode
  index: number
  x?: MotionValue<string>
  className?: string
}) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: 0.1 + index * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
        style={x ? { x } : undefined}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const { t, l } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Profondeur : trois plans qui défilent à des vitesses différentes
  const rulesY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const nameY = useTransform(scrollYProgress, [0, 1], [0, 220])
  const nameOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15])
  const leftX = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const rightX = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const panelY = useTransform(scrollYProgress, [0, 1], [0, -60])

  // Lueur qui suit le pointeur : un disque flou déplacé en transform (pas de repaint du fond)
  const gx = useMotionValue(0)
  const gy = useMotionValue(0)
  const glowX = useSpring(gx, { stiffness: 120, damping: 20, mass: 0.6 })
  const glowY = useSpring(gy, { stiffness: 120, damping: 20, mass: 0.6 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    gx.set(r.width * 0.68)
    gy.set(r.height * 0.32)
  }, [gx, gy])
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    gx.set(e.clientX - r.left)
    gy.set(e.clientY - r.top)
  }

  const still = !!reduce

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      aria-labelledby="hero-title"
      className="hero-light relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden"
    >
      <motion.div aria-hidden="true" style={still ? undefined : { y: gridY }} className="hero-grid absolute inset-0 -z-20" />
      <motion.div aria-hidden="true" style={still ? undefined : { y: rulesY }} className="ledger-rules absolute -inset-x-0 -top-[10%] bottom-0 -z-10" />
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        className="hero-glow pointer-events-none absolute left-0 top-0 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2"
      />

      <Container className="flex flex-1 flex-col justify-between gap-10 pb-10 pt-8 sm:pt-12 lg:pb-14 lg:pt-14">
        <div>
          <p className="flex items-center gap-2 text-muted">
            <PinIcon />
            {profile.location}
          </p>

          <motion.h1
            id="hero-title"
            style={still ? undefined : { y: nameY, opacity: nameOpacity }}
            className="type-display mt-5 text-[clamp(3.75rem,21vw,13rem)] lg:text-[min(14.5vw,13rem)]"
          >
            <NameLine index={0} x={still ? undefined : leftX}>
              Prodige<span className="hidden lg:inline"> Kossi</span>
            </NameLine>
            <NameLine index={1} className="lg:hidden">
              Kossi
            </NameLine>
            <NameLine index={2} x={still ? undefined : rightX} className="lg:pl-[12.5%]">
              Kossigan
            </NameLine>
          </motion.h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <p className="text-balance text-[1.375rem] font-semibold leading-snug [font-stretch:90%] sm:text-[1.75rem]">
              {l(profile.title)}
            </p>
            <p className="mt-4 max-w-[44ch] text-lg text-muted">{l(profile.tagline)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/#projects">
                {t.hero.work}
                <ArrowDownIcon className="size-[18px] transition-transform group-hover/btn:translate-y-0.5" />
              </Button>
              <Button to="/#contact" variant="outline">
                {t.hero.contact}
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-6 lg:col-start-7"
            style={still ? undefined : { y: panelY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <JournalEntry />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
