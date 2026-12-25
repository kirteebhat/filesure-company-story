export type YearStatus = 'asFiled' | 'check' | 'revised' | 'missing'

export type YearView = {
  year: string
  filing: string | null
  revenue: number | null
  profit: number | null
  status: YearStatus
  sentence: string
  /** Profit as a share of revenue, from the engine. null comes with the reason. */
  margin: number | null
  marginNote: string | null
  /** The numbers and unit exactly as filed. */
  asFiled: { unit: string; revenue: unknown; profit: unknown } | null
  /** The figures first filed, when the year was later revised. */
  original: { filing: string; revenue: number | null; profit: number | null } | null
}

export type Category = 'milestone' | 'financial' | 'corporate' | 'concern'
export type EventKind = 'start' | 'results' | 'shares' | 'loan' | 'directors' | 'shareholders' | 'revision' | 'gap'

export type StoryEvent = {
  key: string
  /** Position in time: the filing date, or the end of the year the figures cover. */
  date: string
  year: string
  category: Category
  kind: EventKind
  title: string
  /** When, in words. Only filing dates are known. */
  when: string
  /** What the filing says. */
  what: string
  /** Our explanation, never a claim of cause. */
  why: string
  /** Figures from the same year, for orientation only. */
  context: string | null
  status?: Exclude<YearStatus, 'asFiled'>
  sources: string[]
}

export type Chapter = { id: string; title: string; period: string; intro: string; sources: string[]; events: StoryEvent[] }

/** confirmed: the records themselves show it. verify: looks unusual, cannot be settled here. missing: not in the data. */
export type Classification = 'confirmed' | 'verify' | 'missing'

export type Finding = {
  id: string
  classification: Classification
  /** Main findings change how the story should be read; the rest are context. */
  main: boolean
  title: string
  /** The filing or financial year concerned. */
  affects: string
  found: string
  matters: string
  handling: string
  /** What would settle it, when something could. */
  confirm: string | null
  /** Filing IDs that support the finding. */
  sources: string[]
  /** Rows of the source file the finding is about, for records without an ID and for the filings list. */
  rows: number[]
  /** A year to show in the charts, when the finding is about one. */
  year: string | null
}

export type FilingDetail = {
  /** Values this page worked out from the record. Empty when it worked out none. */
  converted: Array<{ label: string; value: string }>
  /** Revision and repeat relationships, in words. */
  relations: Array<{ text: string; row: number | null }>
  findings: Array<{ id: string; title: string; classification: Classification }>
  /** Where the page uses this record. */
  usedIn: Array<{ label: string; href: string; year?: string }>
}

export type MapState = 'filed' | 'revised' | 'check' | 'absent'
export type MapRow = { label: string; cells: Array<{ year: string; state: MapState; filing?: string }> }

/** One year set against the year before. Each side is either a change or the reason there is none. */
export type ChangeRow = {
  year: string
  filing: string | null
  previousFiling: string | null
  revenue: string | null
  revenueBlocked: string | null
  profit: string | null
}

export type ChartStory = {
  summaries: { revenue: string; profit: string; margin: string }
  /** What the charts cannot show by shape alone. */
  readingNotes: Array<{ text: string; sources: string[] }>
  unitsNote: string
  changes: ChangeRow[]
}

export type Story = {
  years: YearView[]
  charts: ChartStory
  latest: YearView | null
  headline: {
    incorporated: string | null
    marginPerHundred: number | null
    direction: string | null
    directionSources: string[]
    rising: boolean
    profitRecord: string
    records: string
    moneyIntro: string
  }
  opening: string[]
  openingSources: string[]
  chapters: Chapter[]
  findings: Finding[]
  filingDetails: Map<number, FilingDetail>
  recordMap: MapRow[]
  /** Short note per source row, for the filings list. */
  filingNotes: Map<number, string>
  closing: { facts: Array<{ text: string; sources: string[] }>; reading: string[]; checkFirst: string[] }
}
