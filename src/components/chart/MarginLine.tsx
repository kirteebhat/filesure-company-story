import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type DotItemDotProps } from 'recharts'
import { formatPercent } from '../../lib/format'
import { KeepYears } from '../ui/KeepYears'
import { chart } from './chartTheme'
import { asImage, axisWidth, drawing, statusNote, YearColumns, type BarDatum } from './YearBars'

type Props = { data: BarDatum[]; title: string; summary: string; selected: string; onSelect: (year: string) => void; syncId?: string }

const canHover = () => window.matchMedia('(hover: hover)').matches

/* Profit divided by revenue, one point a year. The line stops at a year with no value. */
export function MarginLine({ data, title, summary, selected, onSelect, syncId }: Props) {
  const plotted = data.map((point) => ({ ...point, percent: point.value === null ? null : point.value * 100 }))
  const chosen = data.find((point) => point.year === selected)

  // Filled: a profit. Hollow: a loss. Amber with "?": the figures behind it need verification.
  const dot = ({ cx, cy, payload }: DotItemDotProps) => {
    const { year, value, flagged } = payload as BarDatum
    if (value === null || cx === undefined || cy === undefined) return <g key={year} />
    if (flagged) {
      return (
        <g key={year}>
          <circle cx={cx} cy={cy} r={8} fill="var(--color-check-soft)" stroke={chart.flag} strokeWidth={1.5} />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-check)">
            ?
          </text>
        </g>
      )
    }
    return <circle key={year} cx={cx} cy={cy} r={4.5} fill={value < 0 ? 'var(--color-page)' : chart.profit} stroke={value < 0 ? chart.loss : chart.profit} strokeWidth={2} />
  }

  return (
    <figure className="min-w-0">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="t-subtitle">{title}</span>
        <span className="t-caption">Profit as % of revenue</span>
      </figcaption>
      <p className="t-small mt-1">
        <KeepYears text={summary} />
      </p>
      {chosen && (
        <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
          {statusNote(chosen)}
        </p>
      )}
      <div className="mt-3 h-48" {...asImage(title)}>
        <div {...drawing}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={plotted} syncId={syncId} accessibilityLayer={false} style={{ cursor: 'pointer' }} margin={{ top: 12, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
              <CartesianGrid vertical={false} stroke={chart.grid} />
              <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />
              {/* A band scale puts each point in the middle of the same column as the bars. */}
              <XAxis dataKey="year" scale="band" tickFormatter={(year: string) => `’${year.slice(5)}`} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
              <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />
              {data
                .filter((point) => point.value === null)
                .map((point) => (
                  <ReferenceArea key={point.year} x1={point.year} x2={point.year} fill="var(--color-surface)" stroke="var(--color-line-input)" strokeDasharray="4 3" label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }} />
                ))}
              <ReferenceLine y={0} stroke="var(--color-line-input)" />
              {canHover() && (
                <Tooltip
                  filterNull={false}
                  content={({ active, payload, label }) => {
                    const point = (payload?.[0]?.payload as BarDatum | undefined) ?? data.find((p) => p.year === label)
                    if (!active || !point) return null
                    return (
                      <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
                        <p className="text-muted">Year {point.year}</p>
                        <p className="t-num font-semibold text-ink">{point.value === null ? 'No margin' : formatPercent(point.value)}</p>
                        {point.detail?.map((line) => (
                          <p key={line} className="t-num text-muted">
                            {line}
                          </p>
                        ))}
                      </div>
                    )
                  }}
                />
              )}
              <Line dataKey="percent" stroke={chart.profit} strokeWidth={2} connectNulls={false} dot={dot} activeDot={false} isAnimationActive={false} />
              <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </figure>
  )
}
