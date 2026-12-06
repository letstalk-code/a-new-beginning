'use client'

import Link from 'next/link'
import { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'light' | 'outline-light'
type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: React.ReactNode
}

interface ButtonAsButton extends BaseButtonProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> {
  href?: never
}

interface ButtonAsLink extends BaseButtonProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> {
  href: string
}

type ButtonProps = ButtonAsButton | ButtonAsLink

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-terra-700 text-white hover:bg-terra-800 border border-terra-700 hover:border-terra-800',
  secondary: 'bg-forest-900 text-white hover:bg-forest-600 border border-forest-900',
  outline: 'border border-ink/20 text-ink hover:border-ink bg-transparent',
  ghost: 'text-ink hover:bg-ink/5 border border-transparent',
  light: 'bg-white/90 text-ink hover:bg-white border border-transparent',
  'outline-light': 'border border-white/55 text-white hover:bg-white/10 hover:border-white bg-transparent',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-11 px-5 text-sm',
  md: 'h-[50px] px-6 text-[15px]',
  lg: 'h-[54px] px-7 text-base',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 motion-safe:hover:-translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-500 focus-visible:ring-offset-2'
  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`

  if ('href' in props && props.href) {
    const { href, ...linkProps } = props as ButtonAsLink
    return (
      <Link href={href} className={combinedStyles} {...linkProps}>
        {children}
      </Link>
    )
  }

  return (
    <button className={combinedStyles} {...(props as ButtonAsButton)}>
      {children}
    </button>
  )
}
