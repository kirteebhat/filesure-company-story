import { story } from '../../data/story'
import type { YearView } from '../../services/narrative/types'
import { formatInrShort, formatPercent } from '../../lib/format'

const statusWords: Record<YearView['status'], string> = { asFiled: '', check: 'Needs verification', revised: 'Revised', missing: 'Missing information' }
/* A dash on screen; words for a screen reader, which may skip punctuation. */
const none = (
  <>
    <span aria-hidden="true">—</span>
    <span className="sr-only">No figure</span>
  </>
)
const money = (value: number | null) => (value === null ? none : formatInrShort(value))

export function FiguresTable() {
  return (
    // `relative` keeps the screen-reader-only text inside the scroller; without it, that text widens the page.
    <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Revenue and profit table">
      <table className="t-small w-full border-collapse">
        <caption className="sr-only">Revenue, profit or loss and margin by financial year</caption>
        <thead>
          <tr className="border-b border-line-input text-muted">
            {['Year', 'Revenue', 'Profit or loss', 'Margin', 'Filing', 'Note'].map((heading, i) => (
              <th key={heading} scope="col" className={`py-2 pr-3 font-medium last:pr-0 ${i >= 1 && i <= 3 ? 'text-right' : 'text-left'}`}>
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        {/* Taller rows on touch screens, so each filing link has 44px of its own. */}
        <tbody className="pointer-coarse:[&_td]:py-3 pointer-coarse:[&_th]:py-3">
          {story.years.map((year) => (
            <tr key={year.year} className="border-b border-line align-top">
              <th scope="row" className="py-2 pr-3 text-left font-normal whitespace-nowrap">{year.year}</th>
              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.revenue)}</td>
              <td className="t-num py-2 pr-3 text-right whitespace-nowrap text-ink">{money(year.profit)}</td>
              <td className="t-num py-2 pr-3 text-right text-ink">{year.margin === null ? none : formatPercent(year.margin)}</td>
              <td className="py-2 pr-3 font-mono text-xs">{year.filing ? (
                  <a href={`#filing-${year.filing}`} className="hit-area">
                    <span className="sr-only">Filing </span>
                    {year.filing}
                  </a>
                ) : (
                  none
                )}</td>
              <td className="py-2">{statusWords[year.status]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
