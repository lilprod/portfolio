import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'solid' | 'outline' | 'ghost'

type Props = {
  variant?: Variant
  className?: string
  children: ReactNode
  /** Lien interne (React Router) */
  to?: string
  /** Lien externe ou fichier */
  href?: string
  download?: boolean
  external?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>

const base =
  'group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.9875rem] font-medium tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60'

// Un seul bouton plein par vue : encre pleine, comme un bouton Vercel ; l'orange reste la lumière, pas la peinture
const variants: Record<Variant, string> = {
  solid:
    'bg-signal text-on-signal hover:bg-[color-mix(in_srgb,var(--signal)_84%,var(--bg))] hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--glow)_22%,transparent)]',
  outline: 'border border-line bg-bg text-ink hover:border-line-strong hover:bg-surface',
  ghost: 'px-0 text-ink hover:text-accent',
}

export function Button({ variant = 'solid', className = '', children, to, href, download, external, ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        download={download}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  )
}
