import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'solid' | 'outline'

type Props = {
  variant?: Variant
  className?: string
  children: ReactNode
  /** Lien interne (React Router) */
  to?: string
  /** Lien externe ou fichier */
  href?: string
  download?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>

const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  solid: 'bg-signal text-on-signal hover:brightness-95',
  outline: 'border border-line text-ink hover:border-accent hover:text-accent',
}

export function Button({ variant = 'solid', className = '', children, to, href, download, ...rest }: Props) {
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
      <a href={href} className={cls} download={download}>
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
