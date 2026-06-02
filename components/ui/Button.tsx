'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'gold' | 'light' | 'ghost' | 'white'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: 'default' | 'lg'
  children: ReactNode
  block?: boolean
}

export default function Button({
  variant = 'primary',
  size = 'default',
  children,
  block = false,
  className = '',
  ...props
}: ButtonProps) {
  const base = 'btn'
  const v = `btn-${variant}`
  const s = size === 'lg' ? 'btn-lg' : ''
  const b = block ? 'btn-block' : ''

  return (
    <button className={`${base} ${v} ${s} ${b} ${className}`.trim()} {...props}>
      {children}
    </button>
  )
}
