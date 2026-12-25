import { CircleCheck, CircleDashed, CircleHelp, FileCheck, FilePenLine, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

const tones = {
  neutral: 'bg-surface-strong text-body',
  brand: 'bg-action-soft text-action',
  success: 'bg-success-soft text-success',
  error: 'bg-error-soft text-error',
  check: 'bg-check-soft text-check',
}

export function Badge({ tone = 'neutral', icon: Icon, children }: { tone?: keyof typeof tones; icon?: LucideIcon; children: ReactNode }) {
  return (
    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 text-xs font-medium whitespace-nowrap', tones[tone])}>
      {Icon && <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.6} />}
      {children}
    </span>
  )
}

/* Data status has fixed words, icons and colours, so it reads the same everywhere and never by colour alone. */
const statuses = {
  confirmed: { tone: 'neutral', icon: FileCheck, label: 'Confirmed in the records' },
  check: { tone: 'check', icon: CircleHelp, label: 'Needs verification' },
  revised: { tone: 'brand', icon: FilePenLine, label: 'Revised' },
  missing: { tone: 'neutral', icon: CircleDashed, label: 'Missing information' },
  asFiled: { tone: 'success', icon: CircleCheck, label: 'No issue found' },
} as const

export type DataStatus = keyof typeof statuses

export function StatusBadge({ status }: { status: DataStatus }) {
  const { tone, icon, label } = statuses[status]
  return (
    <Badge tone={tone} icon={icon}>
      {label}
    </Badge>
  )
}
