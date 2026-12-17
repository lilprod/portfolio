import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useI18n } from '../../i18n'
import { sizeOf } from '../../lib/imageSize'
import { paletteFor, screenshotsOf } from '../../lib/projectVisual'
import type { Localized, Project } from '../../types'
import { ProjectCover } from './ProjectCover'

export type Orientation = 'landscape' | 'portrait' | 'unknown'

/** Orientation d'une image, connue une fois chargée */
export function orientationOf(img: HTMLImageElement): Orientation {
  if (!img.naturalWidth) return 'unknown'
  // Seules les vraies captures de téléphone (≥ 1,6:1) prennent le cadre portrait ; une page longue reste un écran
  return img.naturalHeight / img.naturalWidth >= 1.6 ? 'portrait' : 'landscape'
}

interface ShotProps {
  src: string
  alt: Localized
  eager?: boolean
  className?: string
  /** Remonte l'orientation détectée */
  onOrientation?: (o: Orientation) => void
  /** Forme imposée (sinon déduite de l'image) */
  frame?: Orientation
}

/**
 * Une capture d'écran posée sur la planche : cadre d'écran (paysage) ou de téléphone (portrait),
 * déduit des proportions réelles de l'image. Elle apparaît en fondu une fois chargée.
 */
export function Shot({ src, alt, eager = false, className = '', onOrientation, frame }: ShotProps) {
  const { l } = useI18n()
  // Dimensions connues au build : la place et la forme du cadre sont réservées avant le chargement
  const size = sizeOf(src)
  const [orientation, setOrientation] = useState<Orientation>(() =>
    size ? (size.height / size.width >= 1.6 ? 'portrait' : 'landscape') : 'unknown',
  )
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLImageElement>(null)

  const detect = (img: HTMLImageElement) => {
    const o = orientationOf(img)
    setOrientation(o)
    setLoaded(true)
    onOrientation?.(o)
  }

  // Image déjà en cache : onLoad peut être passé avant l'hydratation
  useEffect(() => {
    const img = ref.current
    if (img?.complete && img.naturalWidth) detect(img)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src])

  const shape = frame ?? orientation
  const framing =
    shape === 'portrait'
      ? 'rounded-[1.4rem] border-[5px] sm:border-[6px]'
      : 'rounded-[0.625rem] border-[1px] border-t-[10px] sm:border-t-[14px]'

  return (
    <img
      ref={ref}
      src={src}
      alt={l(alt)}
      width={size?.width}
      height={size?.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={(e) => detect(e.currentTarget)}
      className={`block border-[#1c1c1b] bg-[#1c1c1b] shadow-[0_1px_0_rgb(255_255_255/0.06)_inset,0_30px_60px_-24px_rgb(12_12_11/0.55),0_12px_24px_-12px_rgb(12_12_11/0.3)] transition-opacity duration-500 ${framing} ${
        loaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  )
}

type Variant = 'card' | 'wide' | 'hero'

/**
 * La planche d'un projet : aplat de catégorie, trame de points et lumière zénithale,
 * avec la capture principale (et, en grand format, une capture mobile qui la chevauche).
 * Sans capture réelle : la couverture générée.
 */
export function ProjectVisual({ project, variant = 'card', eager = false }: { project: Project; variant?: Variant; eager?: boolean }) {
  const shots = screenshotsOf(project)
  const { bg, tone } = paletteFor(project)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '200px' })
  const [main, setMain] = useState<Orientation>('unknown')
  const [phone, setPhone] = useState<string | null>(null)

  // Parallaxe de la capture dans sa planche (cartes larges et page détail)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const shotY = useTransform(scrollYProgress, [0, 1], variant === 'card' ? ['0%', '0%'] : ['7%', '-5%'])
  const phoneY = useTransform(scrollYProgress, [0, 1], ['22%', '-12%'])

  // En grand format, on cherche une capture portrait (mobile) parmi les autres images
  useEffect(() => {
    if (variant === 'card' || !inView || shots.length < 2) return
    let cancelled = false
    for (const s of shots.slice(1)) {
      const img = new Image()
      img.onload = () => {
        if (!cancelled && orientationOf(img) === 'portrait') setPhone((p) => p ?? s.src)
      }
      img.src = s.src
    }
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant, inView, project.slug])

  if (shots.length === 0) {
    return (
      <div ref={ref} className="h-full w-full">
        <ProjectCover project={project} scale={variant === 'card' ? 0.9 : 1.05} eager={eager} generated />
      </div>
    )
  }

  const first = shots[0]!
  const phoneShot = phone && main === 'landscape' ? shots.find((s) => s.src === phone) : undefined
  const pad =
    variant === 'hero'
      ? 'px-[6%] pt-[6%] sm:px-[9%] sm:pt-[5%]'
      : variant === 'wide'
        ? 'px-[8%] pt-[8%] sm:px-[7%] sm:pt-[7%]'
        : 'px-[9%] pt-[9%]'

  return (
    <div ref={ref} className="relative isolate h-full w-full overflow-hidden" style={{ backgroundColor: bg }}>
      <div aria-hidden="true" className={`${tone === 'dark' ? 'dot-grid-board' : 'dot-grid-board-dark'} absolute inset-0 -z-10`} />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgb(255_255_255/0.16),transparent)]"
      />
      <motion.div
        style={reduce ? undefined : { y: shotY }}
        className={`flex h-full w-full items-start ${phoneShot ? 'justify-start' : 'justify-center'} ${pad}`}
      >
        <Shot
          src={first.src}
          alt={first.alt}
          eager={eager}
          onOrientation={setMain}
          className={`transition-transform duration-700 ease-out group-hover:-translate-y-[3%] ${
            main === 'portrait' ? 'h-auto w-[44%] max-w-[18rem]' : phoneShot ? 'h-auto w-full sm:w-[80%]' : 'h-auto w-full'
          }`}
        />
      </motion.div>
      {phoneShot && (
        <motion.div
          style={reduce ? undefined : { y: phoneY }}
          className="absolute bottom-[-14%] right-[5%] hidden w-[24%] max-w-[15rem] sm:block"
        >
          <Shot src={phoneShot.src} alt={phoneShot.alt} frame="portrait" className="h-auto w-full" />
        </motion.div>
      )}
    </div>
  )
}
