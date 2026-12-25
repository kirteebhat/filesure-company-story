/* Data models shared by validation, normalization, calculations and anomaly detection. */

export const UNITS = ['rupees', 'lakhs', 'crores'] as const
export type Unit = (typeof UNITS)[number]

export const FORMS = ['Incorporation', 'Accounts', 'Annual return', 'Share allotment', 'Loan registered', 'Loan repaid', 'Director left', 'Director joined'] as const
export type Form = (typeof FORMS)[number]

/** How sure we are of what a statement says. */
export type Confidence = 'confirmed' | 'high' | 'medium' | 'low'

/** confirmed: visible in the data. possible: needs a human. gap: absent. note: limits interpretation. */
export type IssueKind = 'confirmed' | 'possible' | 'gap' | 'note'
export type Severity = 'high' | 'medium' | 'low' | 'info'

export type IssueCode =
  | 'invalid-dataset'
  | 'invalid-record'
  | 'missing-field'
  | 'invalid-field'
  | 'unknown-form'
  | 'unparsed-date'
  | 'date-format'
  | 'mixed-units'
  | 'repeated-filing'
  | 'conflicting-id'
  | 'possible-duplicate'
  | 'revised-accounts'
  | 'unmarked-multiple-accounts'
  | 'unresolved-accounts'
  | 'missing-year'
  | 'scale-outlier'
  | 'negative-revenue'
  | 'zero-revenue'
  | 'partial-first-year'
  | 'loan-order'
  | 'unmatched-repayment'
  | 'director-mismatch'
  | 'missing-annual-return'

export type Issue = {
  code: IssueCode
  kind: IssueKind
  severity: Severity
  confidence: Confidence
  message: string
  /** Positions in the source array, so every issue traces to records. */
  rows: number[]
  filings: string[]
  year?: string
}

/** A record that passed structural validation. Unusable fields are left out, never guessed. */
export type ValidRecord = {
  row: number
  id: string
  form: string
  filed: string
  financialYear: string | null
  unit?: Unit
  revenue?: number
  profit?: number
  note?: string
  directors?: string[]
  name?: string
  lender?: string
  amountInr?: number
  capitalInr?: number
  raisedInr?: number
  shares?: number
  shareholders?: number
  /** The original object, untouched. */
  raw: Readonly<Record<string, unknown>>
}

export type RejectedRecord = { row: number; raw: unknown; reason: string }

/** A valid record with dates in ISO form and money in integer rupees. null means "not available". */
export type Filing = Omit<ValidRecord, 'form' | 'revenue' | 'profit'> & {
  form: Form | null
  formText: string
  filedOn: string | null
  dateFormat: 'iso' | 'day-month-year' | null
  revenueInr: number | null
  profitInr: number | null
  revised: boolean
}
