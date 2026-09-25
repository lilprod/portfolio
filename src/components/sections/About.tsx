import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { skillGroups } from '../../data/skills'
import { useI18n } from '../../i18n'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Section } from '../ui/Section'

export function About() {
  const { t, l } = useI18n()

  return (
    <Section id="about" title={t.about.title}>
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="max-w-[65ch] space-y-4 text-lg leading-relaxed">
          {profile.bio.map((paragraph, i) => (
            <p key={i}>{l(paragraph)}</p>
          ))}
          <div className="pt-4">
            <Button href={profile.cvUrl} download variant="outline">
              {t.about.cv}
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="sr-only">{t.about.skills}</h3>
          {skillGroups.map((group) => (
            <div key={group.label.fr}>
              <h4 className="text-sm font-medium text-muted">{l(group.label)}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <motion.li key={item} whileHover={{ y: -2 }} transition={{ duration: 0.15 }}>
                    <Badge>{item}</Badge>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
