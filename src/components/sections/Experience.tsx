import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { experience } from '../../data/experience'
import { useI18n } from '../../i18n'
import { Section } from '../ui/Section'

export function Experience() {
  const { t, l } = useI18n()
  const ref = useRef<HTMLDivElement>(null)

  // La ligne se trace au fil du défilement : la chronologie est une vraie séquence
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })

  return (
    <Section id="experience" title={t.experience.title}>
      <div ref={ref} className="relative">
        <span aria-hidden="true" className="absolute bottom-1 left-[7px] top-1 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: scrollYProgress }}
          className="absolute bottom-1 left-[7px] top-1 w-px origin-top bg-accent"
        />

        <ol className="space-y-10 pl-9">
          {experience.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-9 top-1.5 size-[15px] rounded-full border-2 border-accent bg-bg"
              />
              <p className="text-sm text-muted">{l(item.period)}</p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">{l(item.title)}</h3>
              <p className="text-muted">
                {item.org}
                {item.place ? `, ${item.place}` : ''}
              </p>
              <ul className="mt-3 max-w-[65ch] list-disc space-y-1 pl-5 text-sm">
                {item.points.map((point, i) => (
                  <li key={i}>{l(point)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
