import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { experience } from '../../data/experience'
import { useI18n } from '../../i18n'
import { Section } from '../ui/Section'

/** Année de début extraite de la période (« Juillet 2021 — aujourd’hui » → 2021) */
function startYear(period: string) {
  return period.match(/\d{4}/)?.[0] ?? ''
}

export function Experience() {
  const { t, l } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // La ligne se trace au fil du défilement : le parcours est une vraie séquence
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <Section id="experience" title={t.experience.title}>
      <div ref={ref} className="relative">
        <span aria-hidden="true" className="absolute bottom-2 left-[6px] top-2 w-[2px] bg-line-strong/30 lg:left-[calc(25%+6px)]" />
        <motion.span
          aria-hidden="true"
          style={reduce ? undefined : { scaleY: scrollYProgress }}
          className="absolute bottom-2 left-[5px] top-2 w-1 origin-top rounded-full bg-cast lg:left-[calc(25%+5px)]"
        />

        <ol className="space-y-14 sm:space-y-20">
          {experience.map((item) => {
            const isEducation = item.points.length === 0
            return (
              <li key={item.id} className="relative grid gap-3 pl-8 lg:grid-cols-4 lg:gap-0 lg:pl-0">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1.5 size-[14px] rounded-full border-2 border-ink lg:left-[25%] ${
                    isEducation ? 'bg-bg' : 'bg-ink'
                  }`}
                />
                <div className="lg:sticky lg:top-28 lg:self-start lg:pr-10">
                  <p aria-hidden="true" className="type-h2 cast-text num text-[3rem] lg:text-[4.5rem]">
                    {startYear(item.period.fr)}
                  </p>
                  <p className="mt-1 text-sm text-muted lg:mt-2">{l(item.period)}</p>
                </div>
                <div className="lg:col-span-3 lg:pl-10">
                  <h3 className="type-h3 text-balance text-[1.5rem] sm:text-[1.875rem]">{l(item.title)}</h3>
                  <p className="mt-1 text-muted">
                    <span className="font-bold text-ink">{item.org}</span>
                    {item.place ? `, ${item.place}` : ''}
                    {isEducation && <span className="ml-2">({t.experience.education})</span>}
                  </p>
                  {item.points.length > 0 && (
                    <ul className="mt-5 grid max-w-[70ch] gap-3 text-[0.9375rem] leading-relaxed xl:grid-cols-2 xl:gap-x-10">
                      {item.points.map((point, i) => (
                        <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:size-2 before:-translate-y-1/2 before:rounded-full before:bg-cast">
                          {l(point)}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
