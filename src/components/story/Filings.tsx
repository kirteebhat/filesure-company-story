import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { filingRows, inRupees } from '../../data/filings'
import { story } from '../../data/story'
import { cx } from '../../lib/cx'
import { Select } from '../ui/Fields'
import { RawFields } from '../ui/RawFields'
import { Section } from './Section'

const ALL = 'All types'
const types = [ALL, ...new Set(filingRows.map((row) => row.form))]
const newestFirst = [...filingRows].sort((a, b) => b.filedOn.localeCompare(a.filedOn) || b.index - a.index)

const columns = 'md:grid-cols-[7rem_minmax(0,1fr)_5rem_4rem_minmax(0,11rem)_1rem]'

export function Filings() {
  const [type, setType] = useState(ALL)
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
  const [target, setTarget] = useState<{ index: number; at: number } | null>(null)

  // A link to #filing-ID, from anywhere on the page or from the address bar, opens that record.
  useEffect(() => {
    const show = (hash: string) => {
      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash)
      if (!matches.length) return
      setType(ALL)
      setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
      setTarget({ index: matches.at(-1)!.index, at: Date.now() })
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href^="#filing-"]')
      if (link) show(link.getAttribute('href')!)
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
    <Section id="filings" title="All filings" intro="Every record in the source file, newest first, including the repeated and replaced ones.">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-64 print:hidden">
          <Select label="Filing type" name="type" value={type} onChange={(event) => setType(event.target.value)} options={types} />
        </div>
        <p role="status" className="t-caption">
          Showing {shown.length} of {filingRows.length} records
        </p>
      </div>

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
          return (
            <li key={row.index} className="border-b border-line">
              <button
                type="button"
                id={`row-${row.index}`}
                aria-expanded={expanded}
                aria-controls={`record-${row.index}`}
                onClick={() => toggle(row.index)}
                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_auto_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
              >
                <span className="t-num order-3 text-muted md:order-none md:text-body">{row.filedLabel}</span>
                <span className="order-1 font-medium text-ink md:order-none">{row.form}</span>
                <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">{row.financialYear ?? '—'}</span>
                <span className="order-2 text-right font-mono text-xs md:order-none md:text-left" translate="no">{row.id}</span>
                <span className="order-5 col-span-2 text-check md:order-none md:col-span-1">{story.filingNotes.get(row.index) ?? ''}</span>
                <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
              </button>
              <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
                <div className="rounded-field bg-surface p-3">
                  <p className="t-small font-semibold text-ink">As filed</p>
                  <RawFields record={row.raw} />
                  {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
