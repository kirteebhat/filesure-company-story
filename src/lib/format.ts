const number = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const rupeesExact = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

/** Short form for reading: ₹11.25 crore, ₹18.4 lakh. A space that cannot wrap joins number and unit. */
export function formatInrShort(rupees: number): string {
  const size = Math.abs(rupees)
  const sign = rupees < 0 ? '−' : ''
  if (size >= 1e7) return `${sign}₹${number.format(size / 1e7)}\u00a0crore`
  if (size >= 1e5) return `${sign}₹${number.format(size / 1e5)}\u00a0lakh`
  return `${sign}₹${number.format(size)}`
}

/** Full figure with Indian digit grouping, for tables and evidence. */
export function formatInrExact(rupees: number): string {
  return rupeesExact.format(rupees).replace('-', '−')
}

const percentage = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1, minimumFractionDigits: 1 })

/** 0.091 -> "9.1%", with a true minus sign. */
export const formatPercent = (ratio: number) => `${percentage.format(ratio * 100).replace('-', '−')}%`

export function formatDate(isoDate: string): string {
  return date.format(new Date(`${isoDate}T00:00:00Z`))
}
