import { useCallback, useState } from 'react'
import { story } from '../../data/story'
import { KeepYears } from '../ui/KeepYears'

const Filing = ({ id }: { id: string }) => (
  <a href={`#filing-${id}`} className="hit-area font-mono text-xs" translate="no">
    <span className="sr-only">Filing </span>
    {id}
  </a>
)

/* A table, not a chart: several years have no valid comparison, and each needs its reason in words. */
export function Changes() {
  // Only very large text makes the table wider than its space. It then scrolls inside this box, so
  // the page never does, and only then is the box a named region that the keyboard can reach.
  const [scrolls, setScrolls] = useState(false)
  const watch = useCallback((box: HTMLDivElement) => {
    const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth))
    // The table is watched too: a larger text size can widen it without changing the box.
    observer.observe(box)
    observer.observe(box.querySelector('table')!)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="mt-10">
      <h3 id="changes-title" className="t-subtitle">
        Change from the year before
      </h3>
      <p className="t-small mt-1 max-w-(--width-reading)">
        Revenue change is this year minus last year, divided by last year. Profit is compared in rupees, because a percentage between a loss and a profit means nothing. Only two years in a row with usable figures are compared.
      </p>
      {/* `relative` keeps the screen-reader-only text inside the box; without it, that text widens the page. */}
      <div ref={watch} className="relative mt-3 overflow-x-auto" {...(scrolls && { tabIndex: 0, role: 'region', 'aria-labelledby': 'changes-title' })}>
        <table aria-labelledby="changes-title" className="t-small w-full border-collapse">
          <thead>
            <tr className="border-b border-line-input text-left text-muted">
              <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
              <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
              <th scope="col" className="py-2 font-medium">Profit</th>
            </tr>
          </thead>
          <tbody>
            {story.charts.changes.map((row) => (
              <tr key={row.year} className="border-b border-line align-top">
                <th scope="row" className="py-2 pr-3 text-left font-normal">
                  <span className="t-num block whitespace-nowrap">{row.year}</span>
                  <span className="flex flex-wrap gap-x-2 text-muted">
                    {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
                  </span>
                </th>
                {row.revenue === null && row.profit === null ? (
                  <td colSpan={2} className="py-2 text-muted">
                    Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
                  </td>
                ) : (
                  <>
                    <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? (
                        <span className="text-muted">
                          Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
                        </span>
                      )}</td>
                    <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
