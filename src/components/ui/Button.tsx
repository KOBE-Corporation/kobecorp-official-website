import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { localizePath } from '../../utils/locale'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  to?: string
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon,
  iconPosition = 'right',
}: ButtonProps) {
  const { language } = useLanguage()

  const variantClasses = {
    primary:
      'btn-premium bg-brand-500 text-white hover:bg-brand-400 shadow-md hover:shadow-[0_14px_32px_-12px_rgba(0,113,252,0.55)] active:translate-y-0 active:scale-[0.98]',
    secondary:
      'bg-white text-neutral-700 border border-neutral-200 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 shadow-subtle hover:shadow-md active:scale-[0.98]',
    outline:
      'bg-transparent text-brand-500 border border-brand-500 hover:bg-brand-50 hover:border-brand-600 active:scale-[0.98]',
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3.5 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const disabledClasses = disabled
    ? 'opacity-50 !cursor-not-allowed hover:!translate-y-0 hover:!shadow-md'
    : 'hover:-translate-y-0.5'
  const baseClasses = `inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-300 focus:outline-none focus:ring-0 focus:border-0 ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`

  const localizedTo = to ? localizePath(to, language) : undefined

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
    </>
  )

  if (disabled && (to || href)) {
    return (
      <span
        role="link"
        aria-disabled="true"
        tabIndex={-1}
        title={href || localizedTo}
        className={`${baseClasses} cursor-not-allowed`}
      >
        {content}
      </span>
    )
  }

  if (localizedTo) {
    return (
      <NavLink to={localizedTo} className={baseClasses}>
        {content}
      </NavLink>
    )
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={baseClasses}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {content}
    </button>
  )
}
