import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { profile } from '../../data/profile'
import { skillGroups } from '../../data/skills'
import { useI18n } from '../../i18n'
import { Button } from '../ui/Button'
import { Section } from '../ui/Section'

/** Un mot qui sort de l'ombre quand la lecture l'atteint */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </>
  )
}

/**
 * Moment épinglé : la phrase d'introduction reste à l'écran
 * et la lumière la parcourt mot à mot au fil du défilement.
 */
function PinnedStatement({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 30%', 'end 75%'] })
  const words = text.split(' ')
  const cls =
    'max-w-[30ch] text-pretty text-[clamp(1.875rem,6vw,4rem)] font-bold leading-[1.06] tracking-[-0.025em] [font-stretch:82%]'

  if (reduce) return <p className={cls}>{text}</p>

  return (
    <div ref={ref} className="relative h-[170vh] sm:h-[190vh]">
      <div className="sticky top-[max(6rem,calc(50svh-12rem))]">
        <p className={cls}>
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>
      </div>
    </div>
  )
}

export function About() {
  const { t, l } = useI18n()
  const [lead, ...rest] = profile.bio

  return (
    <Section id="about" title={t.about.title}>
      {lead && (
        <div>
          <PinnedStatement key={l(lead)} text={l(lead)} />
        </div>
      )}
      <div className="mt-16 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="max-w-[62ch] space-y-4 text-lg text-muted">
            {rest.map((paragraph, i) => (
              <p key={i}>{l(paragraph)}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={profile.cvUrl} download variant="outline">
              {t.about.cv}
            </Button>
            <p className="text-muted">
              {t.about.based} <span className="font-bold text-ink">{profile.location}</span>
            </p>
          </div>
        </div>

        {/* Compétences : en texte courant, regroupées par domaine */}
        <div className="lg:col-span-5">
          <div className="drop rounded-[14px] border-2 border-ink bg-surface p-5 sm:p-7">
          <h3 className="type-h3 text-[1.5rem]">{t.about.skills}</h3>
          <dl className="mt-4 border-t-2 border-ink">
            {skillGroups.map((group) => (
              <div key={group.label.fr} className="grid gap-1 border-b border-line-strong/40 py-4 last:border-b-0 last:pb-0 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <dt className="font-bold text-ink [font-stretch:90%]">{l(group.label)}</dt>
                <dd className="text-[0.9375rem] leading-relaxed text-muted">{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
          </div>
        </div>
      </div>
    </Section>
  )
}
