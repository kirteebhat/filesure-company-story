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

export type Chapter = { id: string; title: string; period: string; intro: string; events: StoryEvent[] }

export type Issue = { id: string; title: string; status: Exclude<YearStatus, 'asFiled'>; see: string; matters: string; handling: string; confirm: string; sources: string[] }
export type Note = { title: string; text: string; sources: string[] }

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
  chapters: Chapter[]
  issues: Issue[]
  notes: Note[]
  recordMap: MapRow[]
  /** Short note per source row, for the filings list. */
  filingNotes: Map<number, string>
  closing: { facts: string[]; reading: string[]; checkFirst: string[] }
}
