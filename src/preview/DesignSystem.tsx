import { ArrowRight, Download } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { YearBars } from '../components/chart/YearBars'
import { Badge, StatusBadge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Figure } from '../components/ui/Figure'
import { SegmentedControl, Select, TextField } from '../components/ui/Fields'
import { SourceRef } from '../components/ui/SourceRef'
import { formatInrExact, formatInrShort } from '../lib/format'
import { story } from '../data/story'

const swatches = [
  ['Text', '--color-text'],
  ['Body', '--color-text-body'],
  ['Muted', '--color-text-muted'],
  ['Brand', '--color-brand'],
  ['Action', '--color-action'],
  ['Action soft', '--color-action-soft'],
  ['Check', '--color-check'],
  ['Check soft', '--color-check-soft'],
  ['Surface', '--color-surface'],
  ['Line', '--color-line'],
  ['Revenue', '--color-revenue'],
  ['Profit', '--color-profit'],
  ['Loss', '--color-loss'],
  ['Flag', '--color-flag'],
] as const

const spacing = [1, 2, 3, 4, 6, 8, 12, 16, 24]
const units = ['Short', 'Exact'] as const

function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-(--section-gap)">
      <div className="container-story">
        <h2 className="t-headline">{title}</h2>
        {intro && <p className="t-small mt-2 max-w-(--width-reading) text-muted">{intro}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}

export function DesignSystem() {
  const [unit, setUnit] = useState<(typeof units)[number]>('Short')
  const money = unit === 'Short' ? formatInrShort : formatInrExact

  return (
    <>
      <a href="#main" className="sr-only rounded-control bg-page p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10">
        Skip to content
      </a>
      <header className="border-b border-line">
        <div className="container-page flex h-15 items-center gap-3">
          <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto" />
          <span aria-hidden="true" className="h-5 w-px bg-line" />
          <span className="t-small font-medium text-ink">Design system</span>
        </div>
      </header>

      <main id="main">
        <div className="container-story py-(--section-gap)">
          <h1 className="t-display">Company story, built from filings</h1>
          <p className="t-lead mt-3">
            Components for review before the company page is assembled. Figures are real values from the fictional dataset.
          </p>
        </div>

        <Section title="Colour" intro="Lavender marks things you can act on. Data uses its own four series colours.">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {swatches.map(([name, token]) => (
              <li key={token}>
                <div className="h-14 rounded-field border border-line" style={{ background: `var(${token})` }} />
                <p className="t-small mt-1 font-medium text-ink">{name}</p>
                <p className="t-caption font-mono break-words" translate="no">{token}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Type" intro="Geist throughout. Geist Mono only for filing IDs and raw fields.">
          <div className="space-y-4">
            <p className="t-display">Display: company name and page opening</p>
            <p className="t-headline">Headline: a section of the story</p>
            <p className="t-title">Title: a finding within a section</p>
            <p className="t-subtitle">Subtitle: chart and record headings</p>
            <p className="t-lead">Lead: the plain-language summary that opens a section, kept to a readable width.</p>
            <p className="max-w-(--width-reading)">Body: explanations in short sentences. “Filed on” is the date a document reached the register, not the date the event happened.</p>
            <p className="t-small">Small: notes under figures.</p>
            <p className="t-caption">Caption: units and provenance.</p>
          </div>
        </Section>

        <Section title="Spacing and widths" intro="4px grid. Reading 680px, story 960px, page 1200px.">
          <ul className="space-y-2">
            {spacing.map((step) => (
              <li key={step} className="flex items-center gap-3">
                <span className="t-caption w-24 font-mono">--space-{step}</span>
                <span className="h-3 rounded-sm bg-brand" style={{ width: `var(--space-${step})` }} />
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Figures and sources" intro="Headline numbers sit on the page. Each carries its filing reference, which opens the original record.">
          <div className="mb-6">
            <SegmentedControl legend="Number format" options={units} value={unit} onChange={setUnit} />
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <Figure label="Revenue, 2024-25" value={money(112_460_000)} note="The latest year filed">
              <SourceRef id="S1266" />
            </Figure>
            <Figure label="Revenue as filed, 2023-24" value={money(891_000)} note="Far below the years either side">
              <StatusBadge status="check" />
              <SourceRef id="S1239" />
            </Figure>
          </div>
        </Section>

        <Section title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">View all filings</Button>
            <Button>
              <Download aria-hidden="true" className="size-4" strokeWidth={1.6} /> Download data
            </Button>
            <Button variant="soft">
              See the evidence <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.6} />
            </Button>
            <Button variant="ghost">Close</Button>
            <Button variant="primary" size="lg">Large button</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
        </Section>

        <Section title="Badges and status" intro="Data status always has an icon and words.">
          <div className="flex flex-wrap gap-3">
            <StatusBadge status="confirmed" />
            <StatusBadge status="check" />
            <StatusBadge status="revised" />
            <StatusBadge status="missing" />
            <StatusBadge status="asFiled" />
            <Badge>Private company</Badge>
          </div>
        </Section>

        <Section title="Surfaces" intro="Used sparingly: most content is separated by space and hairlines.">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <h3 className="t-subtitle">Panel</h3>
              <p className="t-small mt-1">A self-contained object: a chart or a filing record.</p>
            </Card>
            <Card variant="aside">
              <h3 className="t-subtitle">Aside</h3>
              <p className="t-small mt-1">Supporting context that can be skipped.</p>
            </Card>
            <Card variant="check">
              <h3 className="t-subtitle">Check</h3>
              <p className="t-small mt-1">Something to verify against the original filing.</p>
            </Card>
          </div>
        </Section>

        <Section title="Forms" intro="Included for completeness. The story page needs few inputs.">
          <div className="grid gap-4 md:grid-cols-3">
            <TextField label="Search filings" name="search" type="search" autoComplete="off" placeholder="e.g. S1171…" />
            <Select label="Filing type" name="type" options={['All types', 'Accounts', 'Annual return']} />
            <TextField label="Year" name="year" autoComplete="off" inputMode="numeric" defaultValue="20x4" error="Enter a year like 2024-25." />
          </div>
        </Section>

        <Section title="Charts" intro="Two measures, two charts, one axis each. A missing year keeps its place; a doubtful value is hatched and written out.">
          <Card>
            <div className="grid gap-8 lg:grid-cols-2">
              <YearBars title="Revenue" tone="revenue" data={story.years.map((y) => ({ year: y.year, value: y.revenue, flagged: y.status === 'check' }))} />
              <YearBars title="Profit or loss" tone="profit" data={story.years.map((y) => ({ year: y.year, value: y.profit, flagged: y.status === 'check' }))} />
            </div>
          </Card>
        </Section>
      </main>
    </>
  )
}
