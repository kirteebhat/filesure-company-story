/* The whole page, drawn to HTML: its order, its agreement with itself, and how it copes with bad data. */
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import raw from '../../data/raw/filings.json'

async function draw(data: unknown = raw) {
  vi.resetModules()
  vi.doMock('../../data/raw/filings.json', () => ({ default: data }))
  vi.stubGlobal('window', { location: { search: '', href: 'http://localhost/' } })
  const { App } = await import('../../src/App')
  const html = renderToStaticMarkup(createElement(App))
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))
  // Filing links are answered by the filing list, not by an element of that name.
  const broken = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]!).filter((id) => !id.startsWith('filing-') && !ids.has(id))
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replaceAll('\u00a0', ' ')
  const headings = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1])
  return { html, text, broken, headings }
}

afterEach(() => {
  vi.doUnmock('../../data/raw/filings.json')
  vi.unstubAllGlobals()
})

const sections = ['At a glance', 'Revenue and profit', 'The story, year by year', 'Check before relying on this', 'All filings', 'How we read these filings', 'Summing up']

describe('the assembled page', () => {
  it('reads from overview to evidence to summing up', async () => {
    const page = await draw()
    expect(page.headings).toEqual(sections)
    expect(page.broken).toEqual([])
  })

  it('counts what needs verification the same way in the opening and in the findings', async () => {
    const { html, text } = await draw()
    const [, stated] = /(\d+) things need verification/.exec(text)!
    expect(html.match(/id="finding-(loan-order|scale-outlier|partial-first-year)/g)).toHaveLength(Number(stated))
    expect(text).not.toMatch(/needs? checking/i)
  })
})

describe('a file that cannot be used', () => {
  const broken: Record<string, unknown> = {
    'no records': { company: 'X', note: 'n', filings: [] },
    'no list of records': { company: 'X', note: 'n' },
    'records that are not records': { company: 'X', note: 'n', filings: [null, 5, {}] },
    'one unreadable loan': { company: 'X', note: 'n', filings: [{ id: 'A', form: 'Loan registered', filed: 'soon' }] },
  }

  it.each(Object.entries(broken))('%s: every section still says something, and no link leads nowhere', async (_, data) => {
    const page = await draw(data)
    expect(page.headings).toEqual(sections)
    expect(page.broken).toEqual([])
    expect(page.text).toContain('no accounts that can be shown')
    expect(page.text).not.toMatch(/NaN|undefined|Infinity|\[object/)
  })

  it('lists a rejected record as written, draws nothing from it, and lets its finding point to it', async () => {
    const record = { id: 'A9', form: 'Accounts', revenue: 12 }
    const page = await draw({ company: 'X', note: 'n', filings: [record] })
    expect(page.html).toContain('href="#row-0"')
    expect(page.text).toContain('Record 1 in the list')

    const { filingRows } = await import('../../src/data/filings')
    const { FilingDetail } = await import('../../src/components/story/FilingDetail')
    const detail = renderToStaticMarkup(createElement(FilingDetail, { row: filingRows[0]! }))
    expect(detail).toContain('This record could not be read, so nothing on the page is drawn from it.')
    expect(detail).toContain('revenue')
    expect(detail).not.toMatch(/Read by this page|Used on this page|₹/)
  })

  it('does not call an unreadable file clean', async () => {
    expect((await draw({ company: 'X', note: 'n' })).text).toContain('1 confirmed problem in the records.')
  })
})
