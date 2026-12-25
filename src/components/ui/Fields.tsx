import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react'
import { cx } from '../../lib/cx'

const control =
  'h-11 w-full rounded-field border bg-page px-3 text-base text-ink transition-colors duration-(--motion-hover) hover:border-muted disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted'

export function TextField({ label, hint, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
  const id = useId()
  const message = error ?? hint
  return (
    <div>
      <label htmlFor={id} className="t-small font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? `${id}-message` : undefined}
        className={cx(control, 'mt-1', error ? 'border-error' : 'border-line-input')}
        {...props}
      />
      {message && (
        <p id={`${id}-message`} className={cx('t-caption mt-1', error && 'text-error!')}>
          {message}
        </p>
      )}
    </div>
  )
}

export function Select({ label, options, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: readonly string[] }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="t-small font-semibold text-ink">
        {label}
      </label>
      <select id={id} className={cx(control, 'mt-1 border-line-input')} {...props}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}

/** Two to four exclusive choices. Native radios, so arrow keys work without extra code. */
export function SegmentedControl<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
}) {
  const name = useId()
  return (
    <fieldset>
      <legend className="t-small font-semibold text-ink">{legend}</legend>
      <div className="mt-1 inline-flex flex-wrap gap-1 rounded-field bg-surface-strong p-1">
        {options.map((option) => (
          <label
            key={option}
            className="relative flex min-h-9 cursor-pointer items-center rounded-control px-3 text-sm font-medium hover:text-ink has-checked:bg-page has-checked:text-ink has-checked:shadow-card has-focus-visible:outline-2 has-focus-visible:outline-brand pointer-coarse:min-h-11"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={option === value}
              onChange={() => onChange(option)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
