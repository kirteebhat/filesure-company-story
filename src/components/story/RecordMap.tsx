import { CircleHelp, FilePenLine, Minus, Square, type LucideIcon } from 'lucide-react'
import { story } from '../../data/story'
import type { MapState } from '../../services/narrative/types'
import { cx } from '../../lib/cx'

const states: Record<MapState, { icon: LucideIcon; word: string; style: string }> = {
  filed: { icon: Square, word: 'Filed', style: 'bg-action-soft text-action [&_svg]:fill-current' },
  revised: { icon: FilePenLine, word: 'Revised', style: 'bg-action-soft text-action' },
  check: { icon: CircleHelp, word: 'Needs verification', style: 'bg-check-soft text-check' },
  absent: { icon: Minus, word: 'Missing', style: 'text-muted' },
}

const { recordMap, years } = story

type Cell = (typeof recordMap)[number]['cells'][number]

function Mark({ cell, label }: { cell: Cell; label: string }) {
  const { icon: Icon, word, style } = states[cell.state]
  const box = cx('mx-auto flex size-11 items-center justify-center rounded-control', style)
  const icon = <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
  return cell.filing ? (
    <a href={`#filing-${cell.filing}`} className={cx(box, 'hover:outline-1 hover:outline-action')} title={`${word}: ${cell.filing}`}>
      {icon}
      <span className="sr-only">
        {label} {cell.year}: {word}, filing {cell.filing}
      </span>
    </a>
  ) : (
    <span className={box} title={word}>
      {icon}
      <span className="sr-only">{word}</span>
    </span>
  )
}

export function RecordMap() {
  if (!years.length) return null
  return (
    <figure>
      <figcaption id="record-map-title" className="t-subtitle">
        Which years have records
      </figcaption>

      {/* Wide screens: years across. Phones: years down, so nothing scrolls sideways. */}
      <table aria-labelledby="record-map-title" className="mt-3 hidden w-full table-fixed border-collapse md:table">
        <thead>
          <tr>
            <td className="w-32" />
            {years.map((y) => (
              <th key={y.year} scope="col" className="t-caption pb-1 font-normal">{y.year}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {recordMap.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="t-small text-left font-medium text-ink">{row.label}</th>
              {row.cells.map((cell) => (
                <td key={cell.year} className="p-0.5">
                  <Mark cell={cell} label={row.label} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <table aria-labelledby="record-map-title" className="mt-3 w-full border-collapse md:hidden">
        <thead>
          <tr>
            <th scope="col" className="t-caption text-left font-normal">Year</th>
            {recordMap.map((row) => (
              <th key={row.label} scope="col" className="t-caption font-normal">{row.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {years.map((y, i) => (
            <tr key={y.year}>
              <th scope="row" className="t-small t-num text-left font-normal min-[12rem]:whitespace-nowrap">{y.year}</th>
              {recordMap.map((row) => (
                <td key={row.label} className="p-0.5">
                  <Mark cell={row.cells[i]!} label={row.label} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="t-caption mt-3 flex flex-wrap gap-x-4 gap-y-1" aria-label="Key">
        {Object.values(states).map(({ icon: Icon, word, style }) => (
          <li key={word} className="flex items-center gap-1.5">
            <span className={cx('flex size-5 items-center justify-center rounded-control', style)}>
              <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            </span>
            {word}
          </li>
        ))}
      </ul>
    </figure>
  )
}
