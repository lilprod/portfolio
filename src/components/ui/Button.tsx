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
  'group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[2px] px-5 text-[0.9375rem] font-semibold transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  solid: 'bg-signal text-on-signal hover:bg-[color-mix(in_srgb,var(--signal)_86%,white)]',
  outline: 'border border-line-strong text-ink hover:border-accent hover:text-accent',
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
