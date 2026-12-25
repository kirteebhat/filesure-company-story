import type { ButtonHTMLAttributes } from 'react'
import { cx } from '../../lib/cx'

const variants = {
  primary: 'bg-action text-page hover:bg-action-press',
  secondary: 'border-line-input bg-page text-ink hover:bg-surface',
  soft: 'border-action-soft-line bg-action-soft text-action hover:border-action',
  ghost: 'text-body hover:bg-surface-strong hover:text-ink',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants
  size?: 'md' | 'lg'
}

export function Button({ variant = 'secondary', size = 'md', className, type = 'button', ...props }: Props) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-control border border-transparent font-medium whitespace-nowrap',
        'transition-[background-color,border-color,color,scale] duration-(--motion-hover) ease-(--ease-out-soft) active:scale-[0.97]',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
        size === 'lg' ? 'h-12 px-6 text-base' : 'h-10 px-4 text-sm pointer-coarse:h-11',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
