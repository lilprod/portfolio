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
  const visible = active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <Section id="projects" title={t.projects.title} intro={t.projects.intro}>
      <ProjectFilter categories={categories} active={active} onChange={setActive} />

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="flex"
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {visible.length === 0 && <p className="mt-8 text-muted">{t.projects.empty}</p>}
    </Section>
  )
}
