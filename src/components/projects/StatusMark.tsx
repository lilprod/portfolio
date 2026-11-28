import { useI18n } from '../../i18n'
import type { ProjectStatus } from '../../types'

const dot: Record<ProjectStatus, string> = {
  live: 'bg-emerald-600 ring-[3px] ring-emerald-600/30',
  'in-progress': 'bg-cast ring-[3px] ring-cast/30',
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
