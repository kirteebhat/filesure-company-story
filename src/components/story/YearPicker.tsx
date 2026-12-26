import { story } from '../../data/story'
import { cx } from '../../lib/cx'

export function YearPicker({ value, onChange }: { value: string; onChange: (year: string) => void }) {
  return (
    <fieldset className="min-w-0 print:hidden">
      <legend className="t-small font-semibold text-ink">Choose a year</legend>
      <div className="mt-2 grid grid-cols-5 gap-1 max-[14rem]:grid-cols-3 md:grid-cols-9">
        {story.years.map((year) => (
          <label
            key={year.year}
            className={cx(
              'relative flex min-h-11 min-w-0 cursor-pointer flex-col items-center justify-center rounded-control border text-sm leading-tight',
              'transition-colors duration-(--motion-hover) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
              year.year === value ? 'border-action bg-action-soft font-semibold text-action forced-colors:border-4' : 'border-line text-body hover:border-line-input hover:bg-surface',
              year.status === 'missing' && 'border-dashed',
            )}
          >
            <input type="radio" name="year" value={year.year} checked={year.year === value} onChange={() => onChange(year.year)} className="absolute inset-0 cursor-pointer opacity-0" />
            <span className="t-num">FY{year.year.slice(5)}</span>
            <span className="sr-only">, {year.year}</span>
            {year.status === 'check' && (
              <span className="text-xs font-semibold text-check">
                <span aria-hidden="true">check</span>
                <span className="sr-only">needs verification</span>
              </span>
            )}
            {year.status === 'missing' && (
              <span className="text-xs text-muted">
                <span aria-hidden="true">n/a</span>
                <span className="sr-only">no accounts</span>
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
