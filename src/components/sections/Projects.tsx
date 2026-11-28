import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../../data/projects'
import { useI18n } from '../../i18n'
import type { Category } from '../../types'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectFilter } from '../projects/ProjectFilter'
import { Section } from '../ui/Section'

export function Projects() {
  const { t } = useI18n()
  const [active, setActive] = useState<Category | 'all'>('all')

  // Les filtres sont déduits des projets : pas de catégorie vide
  const categories = useMemo(() => Array.from(new Set(projects.map((p) => p.category))), [])
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length }
    for (const p of projects) c[p.category] = (c[p.category] ?? 0) + 1
    return c
  }, [])
  // Projets phares en tête ; sans aucun `featured`, le premier projet est mis en avant
  const ordered = useMemo(() => {
    const anyFeatured = projects.some((p) => p.featured)
    const isWide = (slug: string, i: number) =>
      anyFeatured ? !!projects.find((p) => p.slug === slug)?.featured : i === 0
    const list = projects.map((p, i) => ({ project: p, wide: isWide(p.slug, i) }))
    return [...list.filter((x) => x.wide), ...list.filter((x) => !x.wide)]
  }, [])
  const visible = active === 'all' ? ordered : ordered.filter((x) => x.project.category === active)

  return (
    <Section
      id="projects"
      title={t.projects.title}
      intro={t.projects.intro}
      aside={<p className="num pb-3 font-mono text-[0.875rem] text-muted">{t.projects.count(visible.length)}</p>}
    >
      <ProjectFilter categories={categories} counts={counts} active={active} onChange={setActive} />

      <ul className="mt-10 grid grid-flow-dense gap-x-6 gap-y-8 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map(({ project, wide }) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
              className={`flex ${wide ? 'sm:col-span-2 lg:col-span-3' : ''}`}
            >
              <ProjectCard project={project} wide={wide} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {visible.length === 0 && <p className="mt-8 text-muted">{t.projects.empty}</p>}
    </Section>
  )
}
