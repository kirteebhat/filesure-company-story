import { CircleHelp, IndianRupee, TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { companyName } from '../../data/filings'
import { story } from '../../data/story'
import { cx } from '../../lib/cx'
import { formatDate } from '../../lib/format'
import { opensElsewhere } from '../../lib/links'
import { Amount } from '../ui/Amount'
import { Badge } from '../ui/Badge'
import { KeepYears } from '../ui/KeepYears'
import { SourceList, SourceRef } from '../ui/SourceRef'

function Answer({ icon: Icon, label, text, className, children }: { icon: LucideIcon; label: string; text: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cx('min-w-0 py-4 md:py-0', className)}>
      <dt className="flex items-center gap-2 text-sm text-muted">
        <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
        {label}
      </dt>
      <dd className="mt-2">
        <p className="text-ink">
          <KeepYears text={text} />
        </p>
        {children && <div className="mt-3">{children}</div>}
      </dd>
    </div>
  )
}

/* Rendered in two places, one for each layout; the other is hidden, also from screen readers. */
function ChecksLink() {
  return (
    <a
      href="#checks"
      className="hit-area text-sm font-medium"
      onClick={(event) => {
        if (!opensElsewhere(event)) requestAnimationFrame(() => document.getElementById('checks-title')?.focus())
      }}
    >
      See what needs verification
    </a>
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
              In <span className="whitespace-nowrap max-[10.3rem]:whitespace-normal">{year}</span> it {profit >= 0 ? 'made' : 'lost'} <Amount rupees={Math.abs(profit)} />
              {profit >= 0 ? ' profit on ' : ' on '}
              <Amount rupees={revenue} /> of revenue.
            </p>
            <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
              {profit > 0 && headline.marginPerHundred !== null && <p className="t-lead">About ₹{headline.marginPerHundred} of every ₹100 was profit.</p>}
              {filing && <SourceRef id={filing} />}
            </div>
          </>
        )}

        {/* On a phone the third answer would be below the first screen, so it sits here instead. */}
        <div className="mt-4 flex items-start gap-2 md:hidden">
          <CircleHelp aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" strokeWidth={1.6} />
          <div className="min-w-0">
            <p className="text-ink">
              <KeepYears text={headline.records} />
            </p>
            <ChecksLink />
          </div>
        </div>
      </div>

      <div className="container-story py-8 md:py-12">
        <h2 className="sr-only">At a glance</h2>
        <dl className="grid divide-y divide-line border-t border-line pt-2 md:grid-cols-3 md:gap-8 md:divide-y-0 md:pt-6">
          <Answer icon={headline.rising ? TrendingUp : TrendingDown} label="Direction" text={headline.direction ?? 'There are not two comparable years to show a direction.'}>
            <SourceList ids={headline.directionSources} showDate={false} />
          </Answer>
          <Answer icon={IndianRupee} label="Profit record" text={headline.profitRecord} className="max-md:border-b-0">
            <a href="#money" className="hit-area text-sm font-medium">
              See year by year
            </a>
          </Answer>
          <Answer icon={CircleHelp} label="The records" text={headline.records} className="hidden md:block">
            <ChecksLink />
          </Answer>
        </dl>
      </div>
    </>
  )
}
