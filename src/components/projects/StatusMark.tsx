import { useI18n } from '../../i18n'
import type { ProjectStatus } from '../../types'

const dot: Record<ProjectStatus, string> = {
  live: 'bg-glow ring-[3px] ring-glow/25',
  'in-progress': 'bg-glow/70 ring-[3px] ring-glow/15',
  done: 'bg-muted',
}

/** État d'un projet : point coloré + libellé (texte, pas de pastille décorative) */
export function StatusMark({ status, className = '' }: { status: ProjectStatus; className?: string }) {
  const { t } = useI18n()
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden="true" className={`size-2 rounded-full ${dot[status]}`} />
      {t.projects.status[status]}
    </span>
  )
}
