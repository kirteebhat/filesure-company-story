import { describe, expect, it } from 'vitest'
import raw from '../../data/raw/filings.json'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { buildStory } from '../../src/services/narrative/story'

type Entry = Record<string, unknown>
const original = raw.filings as Entry[]
const strings = (value: unknown): string[] => (typeof value === 'string' ? [value] : value instanceof Map ? [...value.values()].flatMap(strings) : typeof value === 'object' && value ? Object.values(value).flatMap(strings) : [])
const broken = /NaN|undefined|Invalid Date|\bnull\b|\[object/

/** Damages one field, in one record or in every record that has it, in every way we can think of. */
function* damaged() {
  const damage: Array<[string, unknown]> = [['removed', undefined], ['null', null], ['text', 'abc'], ['negative', -1], ['object', {}], ['empty', '']]
  for (const key of new Set(original.flatMap((record) => Object.keys(record)))) {
    for (const [how, value] of damage) {
      for (const forms of [['Loan registered', 'Loan repaid'], null]) {
        const filings = original.map((record) => {
          if (!(key in record) || (forms && !forms.includes(record.form as string))) return record
          const copy: Entry = { ...record, [key]: value }
          if (how === 'removed') delete copy[key]
          return copy
        })
        yield { name: `${forms ? 'loan' : 'every'} ${key} ${how}`, filings }
      }
    }
  }
  for (const [row, record] of original.entries()) {
    yield { name: `row ${row} is null`, filings: original.map((f, i) => (i === row ? null : f)) }
    for (const key of Object.keys(record)) {
      for (const [how, value] of damage) {
        const copy: Entry = { ...record, [key]: value }
        if (how === 'removed') delete copy[key]
        yield { name: `row ${row} ${key} ${how}`, filings: original.map((f, i) => (i === row ? copy : f)) }
      }
    }
  }
}

describe('a damaged file', () => {
  it('never stops the story being built or leaks a broken value into its words', () => {
    const failures: string[] = []
    for (const { name, filings } of damaged()) {
      try {
        const story = buildStory(buildFinancialSummary({ ...raw, filings }))
        // Values quoted back from the file are allowed to be odd; our own sentences are not.
        const ours = strings([story.opening, story.chapters, story.findings, story.filingDetails, story.closing, story.headline, story.charts, story.years.map((y) => y.sentence)])
        const bad = ours.find((text) => broken.test(text))
        if (bad) failures.push(`${name}: "${bad}"`)
      } catch (error) {
        failures.push(`${name}: threw ${(error as Error).message}`)
      }
    }
    expect(failures.length, failures.slice(0, 15).join('\n')).toBe(0)
    // Hundreds of whole stories: a few seconds alone, more alongside other files under coverage.
  }, 30_000)
})
