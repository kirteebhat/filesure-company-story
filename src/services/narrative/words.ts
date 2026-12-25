/* Turning numbers into plain English. */
import { formatDate, formatInrShort } from '../../lib/format'

export const money = formatInrShort
export const date = formatDate
export const percent = (change: number) => `${(Math.abs(change) * 100).toFixed(1)}%`
export const monthYear = (iso: string) => new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`))

export function list(items: readonly string[]): string {
  if (items.length < 3) return items.join(' and ')
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}

export const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`

const small = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
export const inWords = (count: number) => small[count] ?? String(count)

/** "made a profit of ₹4.1 lakh" / "made a loss of ₹3.1 lakh" / "broke even" */
export const result = (profit: number) => (profit > 0 ? `made a profit of ${money(profit)}` : profit < 0 ? `made a loss of ${money(-profit)}` : 'broke even')
export const figures = (revenue: number, profit: number) => `revenue was ${money(revenue)} and the company ${result(profit)}`
export const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
