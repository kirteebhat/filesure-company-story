import type { HTMLAttributes } from 'react'
import { cx } from '../../lib/cx'

/*
 * panel:  a self-contained object (chart, filing record). The only card with a shadow.
 * aside:  supporting material, set back on a tinted surface.
 * check:  something a person needs to verify.
 */
const variants = {
  panel: 'rounded-card border border-line bg-page shadow-card',
  aside: 'rounded-card bg-surface',
  check: 'rounded-field border border-check-line bg-check-soft',
}

export function Card({ variant = 'panel', className, ...props }: HTMLAttributes<HTMLDivElement> & { variant?: keyof typeof variants }) {
  return <div className={cx('min-w-0 p-4 md:p-6', variants[variant], className)} {...props} />
}
