import { story } from '../../data/story'
import type { YearView } from '../../services/narrative/types'
import { formatInrShort, formatPercent } from '../../lib/format'

const statusWords: Record<YearView['status'], string> = { asFiled: '', check: 'Needs verification', revised: 'Revised', missing: 'Missing information' }
const money = (value: number | null) => (value === null ? '—' : formatInrShort(value))

export function FiguresTable() {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Revenue and profit table">
      <table className="t-small w-full border-collapse">
        <thead>
          <tr className="border-b border-line-input text-muted">
            {['Year', 'Revenue', 'Profit or loss', 'Margin', 'Filing', 'Note'].map((heading, i) => (
              <th key={heading} scope="col" className={`py-2 pr-3 font-medium last:pr-0 ${i >= 1 && i <= 3 ? 'text-right' : 'text-left'}`}>
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {story.years.map((year) => (
            <tr key={year.year} className="border-b border-line align-top">
              <th scope="row" className="py-2 pr-3 text-left font-normal whitespace-nowrap">{year.year}</th>
              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.revenue)}</td>
              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.profit)}</td>
              <td className="t-num py-2 pr-3 text-right text-ink">{year.margin === null ? '—' : formatPercent(year.margin)}</td>
              <td className="py-2 pr-3 font-mono text-xs">{year.filing ? <a href={`#filing-${year.filing}`}>{year.filing}</a> : '—'}</td>
              <td className="py-2">{statusWords[year.status]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
