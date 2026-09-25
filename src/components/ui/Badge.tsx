import type { ReactNode } from 'react'

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-line px-3 py-1 font-mono text-xs text-ink/80">
      {children}
    </span>
  )
}
