import { memo, useCallback, useEffect, useState } from 'react'
import { Checks } from './components/story/Checks'
import { Closing } from './components/story/Closing'
import { Filings } from './components/story/Filings'
import { Footer } from './components/story/Footer'
import { Header } from './components/story/Header'
import { Method } from './components/story/Method'
import { Money } from './components/story/Money'
import { Opening } from './components/story/Opening'
import { Timeline } from './components/story/Timeline'
import { story } from './data/story'
import { useArrivals } from './lib/useArrivals'

const initialYear = () => {
  const requested = new URLSearchParams(window.location.search).get('year')
  return story.years.some((y) => y.year === requested) ? requested! : (story.latest?.year ?? story.years.at(-1)?.year ?? '')
}

/* Nothing below the figures depends on the chosen year, so choosing one does not redraw it. */
const AfterFigures = memo(function AfterFigures() {
  return (
    <>
      <Timeline />
      <Checks />
      <Filings />
      <Method />
      <Closing />
    </>
  )
})

export function App() {
  const [year, setYear] = useState(initialYear)

  const selectYear = useCallback((next: string) => {
    setYear(next)
    const url = new URL(window.location.href)
    url.searchParams.set('year', next)
    window.history.replaceState(window.history.state, '', url)
  }, [])
  useArrivals(selectYear)

  // Back and Forward change the address, so the figures have to follow it.
  useEffect(() => {
    const follow = () => setYear(initialYear())
    window.addEventListener('popstate', follow)
    return () => window.removeEventListener('popstate', follow)
  }, [])

  // Printing should include what is folded away.
  useEffect(() => {
    const openAll = () => document.querySelectorAll('details').forEach((details) => (details.open = true))
    window.addEventListener('beforeprint', openAll)
    return () => window.removeEventListener('beforeprint', openAll)
  }, [])

  return (
    <>
      <a href="#main" className="sr-only rounded-control bg-page p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Opening />
        <Money selected={year} onSelect={selectYear} />
        <AfterFigures />
      </main>
      <Footer />
    </>
  )
}
