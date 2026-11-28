import { useI18n } from '../../i18n'
import { architectureOf, flowOf } from '../../lib/architecture'

/**
 * L'architecture d'un projet, lue dans sa pile : client → API → données.
 * Au survol de la carte, un paquet parcourt le bus (transform uniquement).
 * `vertical` : version empilée (colonne latérale de la page détail).
 */
export function Architecture({ stack, vertical = false, className = '' }: { stack: string[]; vertical?: boolean; className?: string }) {
  const { t } = useI18n()
  const flow = flowOf(stack)
  const { tooling } = architectureOf(stack)

  if (vertical) {
    return (
      <div className={className}>
        <ol className="relative space-y-5 pl-6">
          <span aria-hidden="true" className="absolute bottom-2 left-[3px] top-2 w-px bg-line" />
          <span aria-hidden="true" className="arch-packet-y absolute bottom-2 left-0 top-2 w-[7px]">
            <span className="block size-[7px] rounded-full bg-glow shadow-[0_0_12px_var(--glow)]" />
          </span>
          {flow.map(({ tier, items }) => (
            <li key={tier} className="relative">
              <span aria-hidden="true" className="absolute -left-6 top-[0.45rem] size-[7px] rounded-full border border-line-strong bg-bg" />
              <p className="text-[0.8125rem] text-muted">{t.arch[tier]}</p>
              <p className="mt-1 font-mono text-[0.8125rem] leading-relaxed text-ink">{items.join('  ·  ')}</p>
            </li>
          ))}
        </ol>
        {tooling.length > 0 && (
          <p className="mt-5 border-t border-line pt-4 text-[0.8125rem] leading-relaxed text-muted">
            <span className="text-ink">{t.arch.tooling}</span> {tooling.join(', ')}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className={className}>
      <p className="sr-only">
        {t.arch.title} : {flow.map((f) => `${t.arch[f.tier]} ${f.items.join(', ')}`).join(' ; ')}
        {tooling.length > 0 ? ` ; ${t.arch.tooling} ${tooling.join(', ')}` : ''}
      </p>
      <div aria-hidden="true">
        {/* Le bus : un point par étage, un paquet qui le parcourt au survol */}
        <div className="relative mb-2.5 h-[7px] overflow-hidden">
          <span className="absolute inset-x-[3px] top-[3px] h-px bg-line" />
          <span className="arch-packet absolute inset-x-0 top-0 z-10 h-[7px] opacity-0">
            <span className="block size-[7px] rounded-full bg-glow shadow-[0_0_10px_var(--glow)]" />
          </span>
          <div className="relative grid" style={{ gridTemplateColumns: `repeat(${flow.length}, minmax(0, 1fr))` }}>
            {flow.map((f) => (
              <span key={f.tier} className="size-[7px] rounded-full border border-line-strong bg-bg transition-colors duration-300 group-hover:border-glow" />
            ))}
          </div>
        </div>
        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${flow.length}, minmax(0, 1fr))` }}>
          {flow.map(({ tier, items }) => (
            <div key={tier} className="min-w-0">
              <p className="text-[0.75rem] text-muted">{t.arch[tier]}</p>
              <p className="mt-0.5 font-mono text-[0.75rem] leading-[1.55] text-ink">
                {items.map((i) => (
                  <span key={i} className="block truncate">
                    {i}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
        {tooling.length > 0 && <p className="mt-3 truncate text-[0.75rem] text-muted">{tooling.join(' · ')}</p>}
      </div>
    </div>
  )
}
