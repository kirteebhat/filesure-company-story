import type { ReactNode } from 'react'

/** A headline number. Set on the page itself, not inside a card. */
export function Figure({ label, value, note, children }: { label: string; value: string; note?: ReactNode; children?: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="t-small text-muted">{label}</p>
      <p className="t-figure mt-1">{value}</p>
      {note && <p className="t-small mt-1">{note}</p>}
      {children && <div className="mt-3 flex flex-wrap items-start gap-2">{children}</div>}
    </div>
  )
}
