import { useI18n } from '../../i18n'
import type { Category } from '../../types'

interface Props {
  categories: Category[]
  active: Category | 'all'
  onChange: (value: Category | 'all') => void
}

export function ProjectFilter({ categories, active, onChange }: Props) {
  const { t } = useI18n()
  const options: (Category | 'all')[] = ['all', ...categories]

  return (
    <div role="group" aria-label={t.projects.filter} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = option === active
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              selected
                ? 'border-signal bg-signal text-on-signal'
                : 'border-line text-muted hover:border-accent hover:text-ink'
            }`}
          >
            {option === 'all' ? t.projects.all : t.categories[option]}
          </button>
        )
      })}
    </div>
  )
}
