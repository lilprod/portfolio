import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useI18n } from '../../i18n'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * « Derrière l'écran » : une courte boucle vidéo, toujours de nuit, juste avant le contact.
 * Sans son, lue seulement quand elle est visible ; avec « réduire les animations », elle attend un clic sur lecture.
 */
// Fondu sur les quatre bords : la vidéo se fond dans la nuit au lieu d'être posée dans un cadre
const edgeFade = {
  maskImage:
    'linear-gradient(to bottom, transparent, #000 16%, #000 84%, transparent), linear-gradient(to right, transparent, #000 14%, #000 86%, transparent)',
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent, #000 16%, #000 84%, transparent), linear-gradient(to right, transparent, #000 14%, #000 86%, transparent)',
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
} as const

export function Studio() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  // Pause choisie par le visiteur : on ne relance plus automatiquement
  const userPaused = useRef(false)

  useEffect(() => {
    const el = video.current
    if (!el) return
    // iOS n'accepte la lecture automatique que si la vidéo est muette dès le départ
    el.muted = true
    el.defaultMuted = true
    el.setAttribute('muted', '')
    const sync = () => setPlaying(!el.paused)
    el.addEventListener('play', sync)
    el.addEventListener('pause', sync)
    let visible = false
    const play = () => {
      if (!reduce && visible && el.paused && !userPaused.current) void el.play().catch(() => undefined)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting)
        if (visible) play()
        else el.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    // Mode économie d'énergie : la lecture automatique est bloquée jusqu'au premier geste de l'utilisateur
    const events = ['touchstart', 'pointerdown', 'scroll'] as const
    events.forEach((e) => window.addEventListener(e, play, { passive: true }))
    el.addEventListener('canplay', play)
    return () => {
      io.disconnect()
      events.forEach((e) => window.removeEventListener(e, play))
      el.removeEventListener('canplay', play)
      el.removeEventListener('play', sync)
      el.removeEventListener('pause', sync)
    }
  }, [reduce])

  const toggle = () => {
    const el = video.current
    if (!el) return
    if (el.paused) {
      userPaused.current = false
      void el.play().catch(() => undefined)
    } else {
      userPaused.current = true
      el.pause()
    }
  }

  return (
    <section aria-labelledby="studio-title" className="night relative overflow-hidden bg-bg py-24 text-ink sm:py-28 lg:py-36">
      {/* Halo de la lampe, repris de la vidéo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 size-[36rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--glow)_22%,transparent),transparent)]"
      />
      <Container className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="font-mono text-[0.8125rem] text-glow">{t.studio.label}</p>
          <h2 id="studio-title" className="mt-5 max-w-[18ch] text-balance text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
            {t.studio.title}
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg text-muted">{t.studio.body}</p>
          <div className="mt-9">
            <Button href="#contact">{t.studio.cta}</Button>
          </div>
        </div>

        <div className="lg:col-span-6 lg:justify-self-end">
          <div className="relative mx-auto w-full max-w-[26rem]">
            <div
              role="img"
              aria-label={t.studio.alt}
              className="relative aspect-[540/720] w-full overflow-hidden"
              style={edgeFade}
            >
              <video
                ref={video}
                className="size-full object-cover object-center"
                poster="/studio/poster.webp"
                muted
                autoPlay={!reduce}
                loop
                playsInline
                preload={reduce ? 'metadata' : 'auto'}
                aria-hidden="true"
              >
                <source src="/studio/studio.mp4" type="video/mp4" />
              </video>
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? t.studio.pause : t.studio.play}
              className="absolute bottom-[12%] right-[12%] grid size-11 place-items-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow"
            >
              {playing ? (
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="currentColor">
                  <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
                  <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 16 16" className="ml-0.5 size-4" fill="currentColor">
                  <path d="M4.5 2.8v10.4a.8.8 0 0 0 1.2.7l8.4-5.2a.8.8 0 0 0 0-1.4L5.7 2.1a.8.8 0 0 0-1.2.7Z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
