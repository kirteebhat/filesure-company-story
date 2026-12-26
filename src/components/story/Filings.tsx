import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { filingRows } from '../../data/filings'
import { story } from '../../data/story'
import { cx } from '../../lib/cx'
import { decodeHash, opensElsewhere } from '../../lib/links'
import { Select } from '../ui/Fields'
import { FilingDetail } from './FilingDetail'
import { Section } from './Section'

const ALL = 'All types'
const types = [ALL, ...new Set(filingRows.map((row) => row.form))]
const newestFirst = [...filingRows].sort((a, b) => b.filedOn.localeCompare(a.filedOn) || b.index - a.index)

const columns = 'md:grid-cols-[7rem_minmax(0,1fr)_5rem_4rem_minmax(0,11rem)_1rem]'

export function Filings() {
  const [type, setType] = useState(ALL)
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
  const [target, setTarget] = useState<{ index: number; at: number } | null>(null)
  const [unknown, setUnknown] = useState<string | null>(null)

  // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.
  useEffect(() => {
    const show = (address: string) => {
      const hash = decodeHash(address)
      const wanted = /^#(?:filing|row)-(.+)$/.exec(hash)?.[1]
      if (!wanted) return
      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
      setUnknown(matches.length ? null : wanted)
      // The message says every record is listed, so no filter may be left on.
      setType(ALL)
      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
      setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
      setTarget({ index: matches.at(-1)!.index, at: Date.now() })
    }
    const onClick = (event: MouseEvent) => {
      if (opensElsewhere(event)) return
      const href = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')?.getAttribute('href')
      // A new address is handled on hashchange, after the browser has saved where the reader was.
      // Scrolling before that would break the Back button.
      if (href && decodeHash(href) === decodeHash(window.location.hash)) show(href)
    }
    const onHash = () => show(window.location.hash)
    onHash()
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  useEffect(() => {
    if (!target) return
    const row = document.getElementById(`row-${target.index}`)
    row?.scrollIntoView({ block: 'center' })
    row?.focus({ preventScroll: true })
  }, [target])

  const shown = newestFirst.filter((row) => type === ALL || row.form === type)

  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current)
      if (!next.delete(index)) next.add(index)
      return next
    })

  return (
    <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-64 print:hidden">
          <Select label="Filing type" name="type" value={type} onChange={(event) => {
            setType(event.target.value)
            setUnknown(null)
          }} options={types} />
        </div>
        <p role="status" className="t-caption">
          Showing {shown.length} of {filingRows.length} records
        </p>
      </div>

      {unknown && (
        <p role="alert" className="t-small mt-3 wrap-anywhere text-ink">
          There is no filing “{unknown}” in the supplied data. All records are listed below.
        </p>
      )}

      <div aria-hidden="true" className={cx('t-caption mt-4 hidden gap-3 border-b border-line-input pb-2 md:grid', columns)}>
        <span>Filed</span>
        <span>Form</span>
        <span>Year</span>
        <span>Filing</span>
        <span>Note</span>
      </div>
      <ul className="mt-4 border-t border-line md:mt-0 md:border-t-0">
        {shown.map((row) => {
          const expanded = open.has(row.index)
          const note = story.filingNotes.get(row.index) ?? ''
          return (
            <li key={row.index} className="border-b border-line">
              <button
                type="button"
                id={`row-${row.index}`}
                aria-expanded={expanded}
                aria-controls={`record-${row.index}`}
                onClick={() => toggle(row.index)}
                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(40%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
              >
                <span className="t-num order-3 text-muted md:order-none md:text-body">
                  <span className="sr-only">Filed </span>
                  {row.filedLabel}
                </span>
                <span className="order-1 min-w-0 font-medium wrap-break-word text-ink md:order-none">{row.form}</span>
                <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">
                  {row.financialYear ? (
                    <>
                      <span className="sr-only">Year </span>
                      {row.financialYear}
                    </>
                  ) : (
                    <span aria-hidden="true">—</span>
                  )}
                </span>
                <span className="order-2 min-w-0 text-right font-mono text-xs wrap-anywhere md:order-none md:text-left" translate="no">
                  <span className="sr-only">Filing </span>
                  {row.id}
                </span>
                <span className={cx('order-5 col-span-2 md:order-none md:col-span-1', /verification/.test(note) ? 'text-check' : 'text-muted')}>{note}</span>
                <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
              </button>
              <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
                {expanded && <FilingDetail row={row} />}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
