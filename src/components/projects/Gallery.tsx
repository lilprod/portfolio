import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useI18n } from '../../i18n'
import { paletteFor } from '../../lib/projectVisual'
import type { MediaItem, Project } from '../../types'
import { ArrowLeftIcon, CloseIcon } from '../ui/icons'
import { Shot, type Orientation } from './Shot'

/**
 * Galerie de la page projet : chaque capture sur sa planche de couleur, cadrée selon sa forme
 * (écran ou téléphone). Les captures portrait prennent une colonne, les paysages deux.
 * Un clic l'ouvre en grand (Échap, flèches du clavier, retour du focus).
 */
export function Gallery({ project, items }: { project: Project; items: MediaItem[] }) {
  const { t, l } = useI18n()
  const { bg } = paletteFor(project)
  const [shapes, setShapes] = useState<Record<string, Orientation>>({})
  const [open, setOpen] = useState<number | null>(null)
  const images = items.filter((m) => m.type === 'image')
  const videos = items.filter((m) => m.type === 'video')
  const layout = rows(images.map((m) => shapes[m.src] === 'portrait'))

  return (
    <>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6 lg:gap-8">
        {images.map((item, i) => {
          const shape = shapes[item.src] ?? 'unknown'
          const portrait = shape === 'portrait'
          const lg = layout[i] ?? 'full'
          return (
            <li key={item.src} className={`${portrait ? '' : 'sm:col-span-2'} ${lgSpan[lg]}`}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`${t.projects.gallery} : ${l(item.alt)}`}
                className="group relative isolate block w-full overflow-hidden rounded-[18px] border-2 border-ink text-left"
                style={{ backgroundColor: bg }}
              >
                <span aria-hidden="true" className="claustra-board absolute inset-0 -z-10" />
                <span className={`relative block ${portrait ? 'aspect-[4/5]' : 'aspect-[16/11]'} ${lgAspect[lg]}`}>
                  <span className="absolute inset-[5%] flex items-center justify-center">
                    <Shot
                      src={item.src}
                      alt={item.alt}
                      onOrientation={(o) => setShapes((s) => (s[item.src] ? s : { ...s, [item.src]: o }))}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </span>
                </span>
              </button>
            </li>
          )
        })}
        {videos.map((item) => (
          <li key={item.src} className="sm:col-span-2">
            <video
              src={item.src}
              poster={item.poster}
              controls
              preload="metadata"
              playsInline
              aria-label={l(item.alt)}
              className="w-full rounded-[18px] border-2 border-ink"
            />
          </li>
        ))}
      </ul>

      <Lightbox items={images} index={open} onChange={setOpen} />
    </>
  )
}

type Cell = 'full' | 'half' | 'wide' | 'phone' | 'third'
const lgSpan: Record<Cell, string> = {
  full: 'lg:col-span-6',
  half: 'lg:col-span-3',
  wide: 'lg:col-span-4',
  phone: 'lg:col-span-2',
  third: 'lg:col-span-2',
}
// Hauteurs égales sur une même rangée : 4 colonnes en 16/11 ↔ 2 colonnes en 8/11
const lgAspect: Record<Cell, string> = {
  full: 'lg:aspect-[16/8]',
  half: 'lg:aspect-[16/11]',
  wide: 'lg:aspect-[16/11]',
  phone: 'lg:aspect-[7.6/11]',
  third: 'lg:aspect-[4/5]',
}

/**
 * Rangées de la galerie sur grand écran (grille de 6) : un paysage avec un portrait (4 + 2),
 * deux paysages (3 + 3), des portraits par trois (2 + 2 + 2), un paysage seul sur toute la largeur.
 */
function rows(portrait: boolean[]): Cell[] {
  const out: Cell[] = []
  let i = 0
  while (i < portrait.length) {
    const a = portrait[i]
    const b = portrait[i + 1]
    if (b === undefined) {
      out.push(a ? 'third' : 'full')
      i += 1
    } else if (a !== b) {
      out.push(a ? 'phone' : 'wide', b ? 'phone' : 'wide')
      i += 2
    } else if (!a) {
      out.push('half', 'half')
      i += 2
    } else {
      out.push('third')
      i += 1
    }
  }
  return out
}

function Lightbox({ items, index, onChange }: { items: MediaItem[]; index: number | null; onChange: (i: number | null) => void }) {
  const { t, l } = useI18n()
  const closeRef = useRef<HTMLButtonElement>(null)
  const opener = useRef<Element | null>(null)
  const isOpen = index !== null
  const n = items.length

  const go = useCallback((d: number) => index !== null && onChange((index + d + n) % n), [index, n, onChange])

  useEffect(() => {
    if (!isOpen) return
    opener.current = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      ;(opener.current as HTMLElement | null)?.focus?.()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, go, onChange])

  const item = index !== null ? items[index] : undefined

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={l(item.alt)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="night fixed inset-0 z-[70] flex flex-col bg-bg text-ink"
          onClick={(e) => e.target === e.currentTarget && onChange(null)}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="num text-sm font-bold">{t.projects.shotCount(index! + 1, n)}</p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => onChange(null)}
              aria-label={t.projects.close}
              className="grid size-11 place-items-center rounded-full border-2 border-current hover:bg-ink hover:text-bg"
            >
              <CloseIcon />
            </button>
          </div>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20 sm:pb-8"
            onClick={(e) => e.target === e.currentTarget && onChange(null)}
          >
            <motion.img
              key={item.src}
              src={item.src}
              alt={l(item.alt)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.2, 0.75, 0.15, 1] }}
              className="max-h-full max-w-full rounded-[10px] object-contain"
            />
            {n > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.projects.prev}
                  className="absolute bottom-6 left-4 grid size-12 place-items-center rounded-full bg-signal text-on-signal sm:bottom-auto sm:left-5"
                >
                  <ArrowLeftIcon className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.projects.next2}
                  className="absolute bottom-6 right-4 grid size-12 place-items-center rounded-full bg-signal text-on-signal sm:bottom-auto sm:right-5"
                >
                  <ArrowLeftIcon className="size-5 rotate-180" />
                </button>
              </>
            )}
          </div>
          <p className="px-4 pb-5 text-center text-sm sm:px-6">{l(item.alt)}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
