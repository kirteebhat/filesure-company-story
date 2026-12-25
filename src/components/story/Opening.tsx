import { CircleHelp, IndianRupee, TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { companyName } from '../../data/filings'
import { story } from '../../data/story'
import { formatDate, formatInrShort } from '../../lib/format'
import { Badge } from '../ui/Badge'
import { SourceList, SourceRef } from '../ui/SourceRef'

function Answer({ icon: Icon, label, text, children }: { icon: LucideIcon; label: string; text: string; children?: ReactNode }) {
  return (
    <div className="min-w-0 py-4 md:py-0">
      <dt className="flex items-center gap-2 text-sm text-muted">
        <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
        {label}
      </dt>
      <dd className="mt-2">
        <p className="text-ink">{text}</p>
        {children && <div className="mt-3">{children}</div>}
      </dd>
    </div>
  )
}

export function Opening() {
  const { headline, latest } = story
  const { revenue, profit, filing, year } = latest ?? { revenue: null, profit: null, filing: null, year: '' }

  return (
    <>
      <div className="container-story pt-8 md:pt-16">
        <h1 className="t-title" translate="no">{companyName}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
          {headline.incorporated && <span>Incorporated {formatDate(headline.incorporated)}</span>}
          <Badge>Fictional company and figures</Badge>
        </div>

        {revenue !== null && profit !== null && (
          <>
            <p className="t-display mt-8 max-w-3xl md:mt-10">
              In {year} it {profit >= 0 ? 'made' : 'lost'} <span className="whitespace-nowrap">{formatInrShort(Math.abs(profit))}</span>
              {profit >= 0 ? ' profit on ' : ' on '}
              <span className="whitespace-nowrap">{formatInrShort(revenue)}</span> of revenue.
            </p>
            <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
              {profit > 0 && headline.marginPerHundred !== null && <p className="t-lead">About ₹{headline.marginPerHundred} of every ₹100 was profit.</p>}
              {filing && <SourceRef id={filing} />}
            </div>
          </>
        )}
      </div>

      <div className="container-story py-8 md:py-12">
        <h2 className="sr-only">At a glance</h2>
        <dl className="grid divide-y divide-line border-t border-line pt-2 md:grid-cols-3 md:gap-8 md:divide-y-0 md:pt-6">
          <Answer icon={headline.rising ? TrendingUp : TrendingDown} label="Direction" text={headline.direction ?? 'There are not two comparable years to show a direction.'}>
            <SourceList ids={headline.directionSources} showDate={false} />
          </Answer>
          <Answer icon={IndianRupee} label="Profit record" text={headline.profitRecord}>
            <a href="#money" className="hit-area text-sm font-medium">
              See year by year
            </a>
          </Answer>
          <Answer icon={CircleHelp} label="The records" text={headline.records}>
            <a href="#checks" className="hit-area text-sm font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
              See what needs checking
            </a>
          </Answer>
        </dl>
      </div>
    </>
  )
}
