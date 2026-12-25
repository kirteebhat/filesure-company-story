export type ParsedDate = { iso: string; format: 'iso' | 'day-month-year' }

/** Accepts YYYY-MM-DD and DD/MM/YYYY (day first, as written in India). Anything else is null. */
export function parseFiledDate(text: string): ParsedDate | null {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
  const dmy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text)
  if (!iso && !dmy) return null
  const [year, month, day] = iso ? [iso[1], iso[2], iso[3]] : [dmy![3], dmy![2], dmy![1]]
  const candidate = `${year}-${month}-${day}`
  const check = new Date(`${candidate}T00:00:00Z`)
  // Rejects 31/02 and the like, which Date would otherwise roll over or refuse.
  if (Number.isNaN(check.getTime()) || check.toISOString().slice(0, 10) !== candidate) return null
  return { iso: candidate, format: iso ? 'iso' : 'day-month-year' }
}

/* The data does not state the financial year's months. April to March is assumed (Indian convention). */
export const yearStart = (financialYear: string) => `${financialYear.slice(0, 4)}-04-01`
export const financialYearFrom = (startYear: number) => `${startYear}-${String((startYear + 1) % 100).padStart(2, '0')}`
export const financialYearOf = (isoDate: string) => {
  const year = Number(isoDate.slice(0, 4))
  return financialYearFrom(Number(isoDate.slice(5, 7)) >= 4 ? year : year - 1)
}
/** Every financial year from the first to the last, including the absent ones. */
export function yearRange(years: readonly string[]): string[] {
  if (!years.length) return []
  const starts = years.map((year) => Number(year.slice(0, 4)))
  const first = Math.min(...starts)
  return Array.from({ length: Math.max(...starts) - first + 1 }, (_, i) => financialYearFrom(first + i))
}
