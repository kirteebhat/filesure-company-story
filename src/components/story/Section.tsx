import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

export function Section({
  id,
  title,
  intro,
  width = 'story',
  tinted = false,
  children,
}: {
  id: string
  title: string
  intro?: ReactNode
  width?: 'reading' | 'story'
  tinted?: boolean
  children: ReactNode
}) {
  return (
    <section aria-labelledby={`${id}-title`} id={id} className={cx('border-t border-line py-(--section-gap)', tinted && 'bg-surface')}>
      <div className={width === 'reading' ? 'container-reading' : 'container-story'}>
        <h2 id={`${id}-title`} tabIndex={-1} className="t-headline scroll-mt-4">
          {title}
        </h2>
        {intro && <p className="mt-2 max-w-(--width-reading)">{intro}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}
