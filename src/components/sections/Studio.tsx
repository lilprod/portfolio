import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useI18n } from '../../i18n'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

/**
 * « Derrière l'écran » : une courte boucle vidéo, toujours de nuit, juste avant le contact.
 * Sans son, lue seulement quand elle est visible ; image fixe si l'utilisateur réduit les animations.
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

  useEffect(() => {
    const el = video.current
    if (!el || reduce) return
    // iOS n'accepte la lecture automatique que si la vidéo est muette dès le départ
    el.muted = true
    el.defaultMuted = true
    el.setAttribute('muted', '')
    let visible = false
    const play = () => {
      if (visible && el.paused) void el.play().catch(() => undefined)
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
    }
  }, [reduce])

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
          <div
            role="img"
            aria-label={t.studio.alt}
            className="relative mx-auto aspect-[540/720] w-full max-w-[26rem] overflow-hidden"
            style={edgeFade}
          >
            {reduce ? (
              <img src="/studio/poster.webp" alt="" className="size-full object-cover object-center" />
            ) : (
              <video
                ref={video}
                className="size-full object-cover object-center"
                poster="/studio/poster.webp"
                muted
                autoPlay
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              >
                <source src="/studio/studio.mp4" type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
