import { useState, type MouseEvent } from 'react'
import { Bar, BarChart, CartesianGrid, Rectangle, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, usePlotArea, XAxis, YAxis, ZIndexLayer, type BarShapeProps } from 'recharts'
import { formatInrShort } from '../../lib/format'
import { KeepYears } from '../ui/KeepYears'
import { chart } from './chartTheme'

export type BarDatum = {
  year: string
  value: number | null
  flagged?: boolean
  revised?: boolean
  /** Extra tooltip lines: exact value, how it was filed, which filing. */
  detail?: string[]
}

/*
 * Room for the longest axis label, worked out from the data. Twice the largest value allows for
 * the rounded-up top tick and a minus sign. Recharts' own "auto" width clipped labels.
 */
export const axisWidth = (values: Array<number | null>, suffix = '') => {
  const largest = Math.ceil(Math.max(0, ...values.map((v) => Math.abs(v ?? 0))) * 2)
  return Math.max(40, 16 + 8 * `−${axisNumber.format(largest)}${suffix}`.length)
}
const shortYear = (year: string) => `FY${year.slice(5)}`
// Plotted in crore so the axis gets round steps; labels still format the exact rupee value.
const axisNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 7 })
const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−')

function describe(value: number | null, flagged?: boolean) {
  if (value === null) return 'No accounts in the data'
  return `${formatInrShort(value)}${flagged ? ', needs verification' : ''}`
}

/* The marks on a bar, in words, for the readout above the chart. */
export const statusNote = ({ flagged, revised }: BarDatum) => (flagged ? ', needs verification' : revised ? ', revised' : '')

/*
 * On the page a chart is announced as one image: its text alternative is the sentence above it and
 * the table below. Without this a screen reader reads out every axis label. Choosing a year by
 * keyboard is the year picker's job.
 */
export const asImage = (title: string) => ({ role: 'img', 'aria-label': `${title} chart by financial year. The same figures are under “View as table”.` })

/*
 * The drawing inside that image. A click could focus one of its layers, so browsers list them all as
 * unnamed groups. Nothing in it takes the keyboard, so it is hidden from screen readers and takes no focus.
 */
export const drawing = { className: 'h-full', 'aria-hidden': true, onMouseDown: (event: MouseEvent) => event.preventDefault() }

/*
 * A full-height click target for each year. Recharts' own click state is empty when nothing was
 * hovered first, which is what a tap on a phone does.
 */
export function YearColumns({ years, onSelect }: { years: string[]; onSelect: (year: string) => void }) {
  const plot = usePlotArea()
  if (!plot) return null
  const width = plot.width / years.length
  return (
    <ZIndexLayer zIndex={2000}>
      {years.map((year, i) => (
        <rect key={year} data-year={year} x={plot.x + i * width} y={plot.y} width={width} height={plot.height + 24} fill="transparent" onClick={() => onSelect(year)} />
      ))}
    </ZIndexLayer>
  )
}

/** One measure per chart, one y-axis, in ₹ crore. A missing year keeps its slot and says so. */
type Props = {
  data: BarDatum[]
  title: string
  tone: 'revenue' | 'profit'
  /** Highlights a year and lets a tap on any column choose it. */
  selected?: string
  onSelect?: (year: string) => void
  /** Charts that share an id highlight the same year on hover. */
  syncId?: string
  /** Off when the page supplies its own notes and table. */
  standalone?: boolean
  /** One sentence saying what the chart shows, for readers who cannot take it in by eye. */
  summary?: string
}

// Tooltips are for pointers that hover; on touch a tap selects the year instead.
const canHover = () => window.matchMedia('(hover: hover)').matches

export function YearBars({ data, title, tone, selected, onSelect, syncId, standalone = true, summary }: Props) {
  // Below this plot width "FY17" labels touch each other, so they shorten to "’17".
  const [narrow, setNarrow] = useState(false)
  const chosen = data.find((point) => point.year === selected)
  const plotted = data.map((point) => ({ ...point, crore: point.value === null ? null : point.value / 1e7 }))

  const shape = ({ x, y, width, height, payload }: BarShapeProps) => {
    const { value, flagged, revised } = payload as BarDatum
    if (value === null) return <g />
    const fill = flagged ? 'url(#flag-hatch)' : value < 0 ? chart.loss : chart[tone]
    // Recharts gives losses a negative height; normalise so corners round away from the zero line.
    const top = Math.min(y, y + height)
    const size = Math.max(Math.abs(height), 3)
    const r = Math.min(chart.barRadius, size)
    const barTop = value >= 0 && Math.abs(height) < 3 ? top + Math.abs(height) - size : top
    // A loss is hollow as well as red and below zero, so it never depends on colour.
    const paint = value < 0 && !flagged ? { fill: 'var(--color-page)', stroke: chart.loss, strokeWidth: 2 } : { fill }
    return (
      <g>
        <Rectangle x={x} y={barTop} width={width} height={size} {...paint} radius={value < 0 ? [0, 0, r, r] : [r, r, 0, 0]} />
        {revised && !flagged && (
          <g aria-hidden="true">
            <circle cx={x + width / 2} cy={barTop - 12} r={8} fill="var(--color-action-soft)" stroke="var(--color-action)" strokeWidth={1.5} />
            <text x={x + width / 2} y={barTop - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-action)">
              R
            </text>
          </g>
        )}
        {flagged && (
          // A doubtful value can be too small to see, so it gets a marker above it.
          <g aria-hidden="true">
            <circle cx={x + width / 2} cy={barTop - 12} r={8} fill="var(--color-check-soft)" stroke={chart.flag} strokeWidth={1.5} />
            <text x={x + width / 2} y={barTop - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-check)">
              ?
            </text>
          </g>
        )}
      </g>
    )
  }

  return (
    <figure className="min-w-0">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="t-subtitle">{title}</span>
        <span className="t-caption">₹ crore, years ending March</span>
      </figcaption>
      {summary && (
        <p className="t-small mt-1">
          <KeepYears text={summary} />
        </p>
      )}
      {/* Answers a tap straight away, wherever the year panel happens to be. */}
      {chosen && (
        <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
          {statusNote(chosen)}
        </p>
      )}
      <div className="mt-3 h-56 md:h-64" {...(onSelect && asImage(title))}>
        <div {...(onSelect ? drawing : { className: 'h-full' })}>
          <ResponsiveContainer width="100%" height="100%" onResize={(width) => setNarrow(width < 340)}>
            <BarChart
              data={plotted}
              syncId={syncId}
              accessibilityLayer={!onSelect}
              style={onSelect && { cursor: 'pointer' }}
              margin={{ top: 22, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
              <defs>
                <pattern id="flag-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="6" height="6" fill="var(--color-check-soft)" />
                  <rect width="3" height="6" fill={chart.flag} />
                </pattern>
              </defs>
              <CartesianGrid vertical={false} stroke={chart.grid} />
              {selected && <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />}
              <XAxis dataKey="year" tickFormatter={(year: string) => (narrow ? `’${year.slice(5)}` : shortYear(year))} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
              <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
              {data
                .filter((point) => point.value === null)
                .map((point) => (
                  <ReferenceArea
                    key={point.year}
                    x1={point.year}
                    x2={point.year}
                    fill="var(--color-surface)"
                    stroke="var(--color-line-input)"
                    strokeDasharray="4 3"
                    label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }}
                  />
                ))}
              <ReferenceLine y={0} stroke="var(--color-line-input)" />
              {canHover() && <Tooltip
                // The missing year has no value, and still needs to say so.
                filterNull={false}
                cursor={{ fill: 'var(--color-surface-strong)' }}
                content={({ active, payload }) => {
                  const point = payload?.[0]?.payload as BarDatum | undefined
                  if (!active || !point) return null
                  return (
                    <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
                      <p className="text-muted">Year {point.year}</p>
                      <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>
                      {point.detail?.map((line) => (
                        <p key={line} className="t-num text-muted">
                          {line}
                        </p>
                      ))}
                    </div>
                  )
                }}
              />}
              <Bar dataKey="crore" maxBarSize={chart.maxBarSize} shape={shape} isAnimationActive={false} />
              {onSelect && <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Exceptions are written out, so they never depend on colour, hatching or hovering. */}
      {standalone && <>
      <ul className="t-caption mt-2 space-y-1">
        {data
          .filter((point) => point.value === null || point.flagged || (point.value ?? 0) < 0)
          .map((point) => (
            <li key={point.year}>
              <span className="font-medium text-ink">{shortYear(point.year)}:</span> {describe(point.value, point.flagged)}
              {(point.value ?? 0) < 0 && ' (loss)'}
            </li>
          ))}
      </ul>
      <details className="mt-3">
        <summary className="hit-area t-small inline-block font-medium text-action hover:underline">View as table</summary>
        <table className="t-small mt-2 w-full border-collapse">
          <caption className="sr-only">{title} by financial year</caption>
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th scope="col" className="py-1 font-medium">Year</th>
              <th scope="col" className="py-1 text-right font-medium">{title}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((point) => (
              <tr key={point.year} className="border-b border-line">
                <th scope="row" className="py-1 text-left font-normal">{point.year}</th>
                <td className="t-num py-1 text-right text-ink">{describe(point.value, point.flagged)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      </>}
    </figure>
  )
}
