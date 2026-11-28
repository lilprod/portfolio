import { useI18n } from '../../i18n'
import type { Category } from '../../types'

interface Props {
  categories: Category[]
  counts: Record<string, number>
  active: Category | 'all'
  onChange: (value: Category | 'all') => void
}

export function ProjectFilter({ categories, counts, active, onChange }: Props) {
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
            className={`inline-flex h-11 items-center gap-2.5 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors ${
              selected
                ? 'border-signal bg-signal text-on-signal'
                : 'border-line-strong text-ink hover:border-accent hover:text-accent'
            }`}
          >
            {option === 'all' ? t.projects.all : t.categories[option]}
            <span className={`num text-sm ${selected ? 'text-on-signal/70' : 'text-muted'}`}>{counts[option]}</span>
          </button>
        )
      })}
    </div>
  )
}
