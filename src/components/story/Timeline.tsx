import { Building2, ChevronDown, CircleDashed, Coins, FilePenLine, IndianRupee, Landmark, Users, type LucideIcon } from 'lucide-react'
import { useRef } from 'react'
import { story } from '../../data/story'
import type { Category, Chapter, EventKind, StoryEvent } from '../../services/narrative/types'
import { cx } from '../../lib/cx'
import { StatusBadge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { KeepYears } from '../ui/KeepYears'
import { SourceList } from '../ui/SourceRef'
import { Section } from './Section'

const icons: Record<EventKind, LucideIcon> = {
  start: Building2,
  results: IndianRupee,
  shares: Coins,
  loan: Landmark,
  directors: Users,
  shareholders: Users,
  revision: FilePenLine,
  gap: CircleDashed,
}

/* Word, colour and fill differ, so the four kinds never depend on colour alone. */
const categories: Record<Category, { word: string; marker: string }> = {
  milestone: { word: 'Milestone', marker: 'border-ink bg-ink text-page' },
  financial: { word: 'Money', marker: 'border-revenue bg-page text-revenue' },
  corporate: { word: 'People and ownership', marker: 'border-line-input bg-surface-strong text-body' },
  concern: { word: 'About the records', marker: 'border-flag bg-check-soft text-check border-dashed' },
}

function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon }) {
  return (
    <span className={cx('relative flex size-8 shrink-0 items-center justify-center rounded-pill border', categories[category].marker)}>
      <Icon aria-hidden="true" className="size-4" strokeWidth={1.7} />
    </span>
  )
}

function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
  return (
    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden max-[11rem]:before:hidden sm:gap-4">
      {/* Very large text on a narrow phone needs the whole width; the category is also written in words. */}
      <span className="mt-2 max-[11rem]:hidden">
        <Marker category={event.category} icon={icons[event.kind]} />
      </span>
      <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">
        <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1 wrap-anywhere">
            <span className="t-caption block">
              {categories[event.category].word}. <KeepYears text={event.when} />
            </span>
            <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-ink">
                <KeepYears text={event.title} />
              </span>
              {event.status && <StatusBadge status={event.status} />}
            </span>
            <span className="t-small mt-1 block">
              <KeepYears text={event.what} />
            </span>
          </span>
          <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
        </summary>
        <div className="reveal space-y-3 px-2 pt-1 pb-4">
          <dl className="space-y-3">
            <div>
              <dt className="t-small font-semibold text-ink">Why it matters</dt>
              <dd className="t-small">
                <KeepYears text={event.why} />
              </dd>
            </div>
            {event.context && (
              <div>
                <dt className="t-small font-semibold text-ink">{event.kind === 'results' ? 'The year in figures' : 'Same year'}</dt>
                <dd className="t-small">
                  <KeepYears text={event.context} />
                </dd>
              </div>
            )}
          </dl>
          <SourceList ids={event.sources} />
        </div>
      </details>
    </li>
  )
}

function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: ReadonlyMap<string, string> }) {
  return (
    <section aria-labelledby={`${chapter.id}-title`} id={chapter.id} className="mt-10 scroll-mt-4">
      <h3 id={`${chapter.id}-title`} className="t-title">
        {chapter.title}
      </h3>
      <p className="t-small mt-1 text-muted">
        <span className="t-num">
          <KeepYears text={chapter.period} />.
        </span> <KeepYears text={chapter.intro} />
      </p>
      <div className="mt-2">
        <SourceList ids={chapter.sources} showDate={false} />
      </div>
      <ol className="mt-4">
        {chapter.events.map((event) => (
          <Entry key={event.key} event={event} anchor={anchors.get(event.key)} />
        ))}
      </ol>
    </section>
  )
}

// The first entry of each year is where "events this year" links land.
const anchors = new Map<string, string>()
const seen = new Set<string>()
for (const event of story.chapters.flatMap((chapter) => chapter.events)) {
  if (!seen.has(event.year)) anchors.set(event.key, `events-${event.year}`)
  seen.add(event.year)
}

export function Timeline() {
  const list = useRef<HTMLDivElement>(null)
  const setAll = (open: boolean) => list.current?.querySelectorAll('details').forEach((details) => (details.open = open))

  if (!story.chapters.length) {
    return (
      <Section id="events" title="The story, year by year" width="reading">
        <p>The data has no dated events that can be shown.</p>
      </Section>
    )
  }

  return (
    <Section id="events" title="The story, year by year" width="reading">
      <div className="space-y-3">
        {story.opening.map((paragraph) => (
          <p key={paragraph} className="t-lead">
            <KeepYears text={paragraph} />
          </p>
        ))}
        <SourceList ids={story.openingSources} showDate={false} />
      </div>
      <p className="t-small mt-4 text-muted">
        Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <nav aria-label="Chapters" className="flex flex-wrap gap-x-4 gap-y-2 pointer-coarse:gap-y-6">
          {story.chapters.map((chapter) => (
            <a key={chapter.id} href={`#${chapter.id}`} className="hit-area t-small font-medium">
              {chapter.title}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap gap-2">
          <Button variant="ghost" onClick={() => setAll(true)}>
            Open all<span className="sr-only"> entries</span>
          </Button>
          <Button variant="ghost" onClick={() => setAll(false)}>
            Close all<span className="sr-only"> entries</span>
          </Button>
        </div>
      </div>

      <div ref={list}>
        {story.chapters.map((chapter) => (
          <ChapterBlock key={chapter.id} chapter={chapter} anchors={anchors} />
        ))}
      </div>
    </Section>
  )
}
