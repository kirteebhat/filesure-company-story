/* Small invented filings for testing rules the real file does not exercise. Never shown on the page. */
let next = 0
const id = () => `T${++next}`

export const accounts = (year: string, revenue: unknown, profit: unknown, extra: Record<string, unknown> = {}) => ({
  id: id(), form: 'Accounts', filed: `${Number(year.slice(0, 4)) + 1}-10-30`, financial_year: year, unit: 'rupees', revenue, profit, ...extra,
})
export const filing = (form: string, filed: string, extra: Record<string, unknown> = {}) => ({ id: id(), form, filed, financial_year: null, ...extra })
export const dataset = (...filings: unknown[]) => ({ company: 'Test Co', note: 'test data', filings })
