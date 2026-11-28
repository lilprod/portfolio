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
  'group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-base font-bold [font-stretch:92%] transition-[background-color,color,border-color,transform] duration-200 disabled:cursor-not-allowed disabled:opacity-60'

// Le bouton principal est un objet posé au soleil : ombre dure, il s'enfonce dans son ombre au clic
const variants: Record<Variant, string> = {
  solid:
    'drop [--drop:var(--cast)] border-2 border-signal bg-signal text-on-signal hover:-translate-y-0.5 active:translate-x-[calc(var(--cast-x)*4px)] active:translate-y-[calc(var(--cast-y)*4px)]',
  outline: 'border-2 border-ink text-ink hover:bg-ink hover:text-bg',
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
