import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { useLomeSun } from '../../lib/sun'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { ArrowDownIcon } from '../ui/icons'

/** Nombre de couches de l'extrusion : assez pour une ombre continue, pas plus */
const LAYERS = 26
/** Longueur maximale de l'ombre, en em de la taille du nom */
const MAX = 0.3

/** Une couche de l'ombre : décalée d'une fraction du vecteur d'ombre (transform uniquement) */
function ShadowLayer({ children, dx, dy, i }: { children: ReactNode; dx: MotionValue<number>; dy: MotionValue<number>; i: number }) {
  const k = i / LAYERS
  const x = useTransform(dx, (v) => `${v * k}em`)
  const y = useTransform(dy, (v) => `${v * k}em`)
  return (
    <motion.span aria-hidden="true" style={{ x, y }} className="absolute left-0 top-0 block text-cast">
      {children}
    </motion.span>
  )
}

/** Une ligne du nom : monte derrière un masque, puis porte son ombre */
function CastLine({
  children,
  index,
  dx,
  dy,
  drift,
  className = '',
}: {
  children: ReactNode
  index: number
  dx: MotionValue<number>
  dy: MotionValue<number>
  drift?: MotionValue<string>
  className?: string
}) {
  return (
    <span className={`block ${className}`}>
      <motion.span
        className="relative block w-max"
        initial={{ y: '0.35em', opacity: 0 }}
        animate={{ y: '0em', opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.1 + index * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <motion.span className="relative block" style={drift ? { x: drift } : undefined}>
          {Array.from({ length: LAYERS }, (_, i) => (
            <ShadowLayer key={i} dx={dx} dy={dy} i={LAYERS - i}>
              {children}
            </ShadowLayer>
          ))}
          <span className="relative block">{children}</span>
        </motion.span>
      </motion.span>
    </span>
  )
}

/** Petit cadran : la position du soleil vue depuis Lomé, face à la mer */
function SunDial({ x, y, day }: { x: number; y: number; day: boolean }) {
  // Le soleil est à l'opposé de l'ombre
  const sx = 20 - x * 13
  const sy = 20 - y * 13
  return (
    <svg viewBox="0 0 40 40" className="size-11 shrink-0" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path d={`M20 20L${20 + x * 15} ${20 + y * 15}`} stroke="var(--cast)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="20" cy="20" r="2.5" fill="currentColor" />
      <circle cx={sx} cy={sy} r="4.5" fill={day ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Hero() {
  const { t, l, lang } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const reduce = !!useReducedMotion()
  const sun = useLomeSun(lang)
  const [finePointer, setFinePointer] = useState(false)

  useEffect(() => {
    setFinePointer(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  }, [])

  // Vecteur d'ombre (en em). Il part de zéro : au chargement, le soleil « se lève » et l'ombre pousse.
  const restX = sun.x * (0.06 + MAX * sun.length)
  const restY = sun.y * (0.06 + MAX * sun.length)
  const tx = useMotionValue(reduce ? restX : 0)
  const ty = useMotionValue(reduce ? restY : 0)
  const sx = useSpring(tx, { stiffness: 60, damping: 16, mass: 0.9 })
  const sy = useSpring(ty, { stiffness: 60, damping: 16, mass: 0.9 })
  const pointerActive = useRef(false)

  useEffect(() => {
    if (reduce) {
      tx.jump(restX)
      ty.jump(restY)
      return
    }
    const id = window.setTimeout(() => {
      if (pointerActive.current) return
      tx.set(restX)
      ty.set(restY)
    }, 650)
    return () => window.clearTimeout(id)
  }, [reduce, restX, restY, tx, ty])

  // Défilement : le soleil se couche, l'ombre s'allonge, les deux lignes s'écartent
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const stretch = useTransform(scrollYProgress, [0, 1], [1, 2.6])
  const dx = useTransform<number, number>([sx, stretch], ([a, b]) => a * b)
  const dy = useTransform<number, number>([sy, stretch], ([a, b]) => a * b)
  const leftX = useTransform(scrollYProgress, [0, 1], ['0%', '-9%'])
  const rightX = useTransform(scrollYProgress, [0, 1], ['0%', '7%'])
  const nameY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const infoY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const sunSet = useTransform(scrollYProgress, [0, 1], [0, 420])

  // Le disque solaire : à l'opposé de l'ombre, puis sous le pointeur quand on le déplace
  const discX = useMotionValue(0)
  const discY = useMotionValue(0)
  const dX = useSpring(discX, { stiffness: 40, damping: 18, mass: 1 })
  const dY = useSpring(discY, { stiffness: 40, damping: 18, mass: 1 })
  const discYTotal = useTransform<number, number>([dY, sunSet], ([a, b]) => a + b)

  useEffect(() => {
    const el = ref.current
    if (!el || pointerActive.current) return
    const r = el.getBoundingClientRect()
    const cx = r.width * 0.5 - sun.x * r.width * 0.34
    const cy = r.height * 0.3 - sun.y * r.height * 0.32
    discX.jump(cx)
    discY.jump(cy)
  }, [sun.x, sun.y, discX, discY])

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !nameRef.current) return
    pointerActive.current = true
    const box = e.currentTarget.getBoundingClientRect()
    const name = nameRef.current.getBoundingClientRect()
    const px = e.clientX - box.left
    const py = e.clientY - box.top
    discX.set(px)
    discY.set(py)
    // L'ombre s'éloigne du pointeur ; plus il est loin du nom, plus elle est longue (soleil bas)
    const vx = name.left + name.width / 2 - e.clientX
    const vy = name.top + name.height / 2 - e.clientY
    const dist = Math.hypot(vx, vy) || 1
    const len = 0.06 + MAX * Math.min(1, dist / (box.width * 0.55))
    tx.set((vx / dist) * len)
    ty.set((vy / dist) * len)
  }
  const onPointerLeave = () => {
    if (reduce) return
    pointerActive.current = false
    tx.set(restX)
    ty.set(restY)
    const box = ref.current?.getBoundingClientRect()
    if (box) {
      discX.set(box.width * 0.5 - sun.x * box.width * 0.34)
      discY.set(box.height * 0.3 - sun.y * box.height * 0.32)
    }
  }

  const elevation = Math.round(sun.elevation)
  const clock = sun.day ? t.hero.clock(sun.time, elevation) : t.hero.night(sun.time)

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden"
    >
      {/* Le soleil (ou la lune, la nuit) : un disque plein, déplacé en transform */}
      <motion.div
        aria-hidden="true"
        style={{ x: dX, y: reduce ? dY : discYTotal }}
        className="pointer-events-none absolute left-0 top-0 -z-10 size-[min(86vw,40rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun"
      />

      <Container className="flex flex-1 flex-col justify-end gap-10 pb-8 pt-8 sm:justify-between sm:pt-12 lg:pb-12 lg:pt-10">
        <motion.h1
          id="hero-title"
          ref={nameRef}
          style={reduce ? undefined : { y: nameY }}
          className="type-display text-[clamp(4.25rem,29vw,19rem)] sm:text-[24vw] lg:text-[min(19vw,32svh)]"
        >
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden="true" className="block">
            <CastLine index={0} dx={dx} dy={dy} drift={reduce ? undefined : leftX}>
              Prodige
            </CastLine>
            <CastLine index={1} dx={dx} dy={dy} drift={reduce ? undefined : rightX} className="sm:pl-[0.5em] lg:pl-[1.1em]">
              Kossigan
            </CastLine>
          </span>
        </motion.h1>

        <motion.div
          style={reduce ? undefined : { y: infoY }}
          className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <motion.div
            className="lg:col-span-6 xl:col-span-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <p className="text-balance text-[1.375rem] font-bold leading-[1.15] [font-stretch:85%] sm:text-[1.875rem]">
              {l(profile.title)}
            </p>
            <p className="mt-3 max-w-[44ch] text-lg text-muted">{l(profile.tagline)}</p>
            <div className="mt-7 flex flex-wrap gap-3">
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
            className="flex max-w-[30rem] items-start gap-4 lg:col-span-5 lg:col-start-8 lg:justify-self-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <SunDial x={sun.x} y={sun.y} day={sun.day} />
            <div className="text-[0.9375rem] leading-snug">
              <p className="num" aria-live="off">
                {clock}
              </p>
              {finePointer && !reduce && <p className="mt-1.5 font-semibold">{t.hero.hint}</p>}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
