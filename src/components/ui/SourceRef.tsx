import { ChevronDown, FileText } from 'lucide-react'
import { useId, useState } from 'react'
import { inRupees, repeatedNote, rowsFor } from '../../data/filings'
import { cx } from '../../lib/cx'
import { KeepYears } from './KeepYears'
import { RawFields } from './RawFields'

/** The filing reference attached to a figure. Opens the original record in place. */
export function SourceRef({ id, showDate = true }: { id: string; showDate?: boolean }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rows = rowsFor(id)
  const first = rows.at(-1)
  const repeated = repeatedNote(rows)

  if (!first) return <span className="t-caption">Filing {id} is not in the supplied data</span>

  return (
    <div className={cx('min-w-0', open && 'w-full')}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-7 max-w-full flex-wrap items-center gap-x-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
      >
        <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
        <span className="sr-only">Source filing</span>
        <span className="min-w-0 font-mono font-medium wrap-anywhere" translate="no">
          {id}
        </span>
        {/* Together, so large text never leaves the arrow on a line by itself. */}
        <span className="flex items-center gap-x-1.5">
          {showDate && <span>filed {first.filedLabel}</span>}
          <ChevronDown aria-hidden="true" className={cx('size-3.5 shrink-0', open && 'rotate-180')} strokeWidth={1.6} />
        </span>
      </button>
      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left wrap-break-word">
        {repeated && <p className="t-caption">{repeated}</p>}
        {rows.map((row) => (
          <div key={row.index}>
            <p className="t-small font-semibold text-ink">{row.form}, as filed</p>
            <RawFields record={row.raw} />
            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): <KeepYears text={inRupees(row) ?? ''} /></p>}
          </div>
        ))}
        <a href={`#filing-${id}`} className="hit-area t-small inline-block font-medium">
          Show in all filings<span className="sr-only">: {id}</span>
        </a>
      </div>
    </div>
  )
}

export function SourceList({ ids, showDate }: { ids: readonly string[]; showDate?: boolean }) {
  if (!ids.length) return null
  return (
    <div className="flex flex-wrap items-start gap-2">
      {ids.map((id) => (
        <SourceRef key={id} id={id} showDate={showDate} />
      ))}
    </div>
  )
}
