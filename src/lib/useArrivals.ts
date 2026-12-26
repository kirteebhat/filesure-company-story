import { useEffect } from 'react'
import { opensElsewhere } from './links'

/*
 * Makes in-page links, direct links and the Back button arrive somewhere useful: folded content is
 * opened and focused, a link carrying data-year first selects that year, and going back returns the
 * keyboard to the link that was followed. Filing records are opened by the filing list itself.
 */
export function useArrivals(selectYear: (year: string) => void) {
  useEffect(() => {
    /** The links followed so far. Each history entry that was left remembers which one. */
    const origins: HTMLElement[] = []
    let returnedTo: string | null = null

    const reveal = (hash: string, scroll = false) => {
      const target = hash.length > 1 && !/^#(filing|row)-/.test(hash) ? document.getElementById(hash.slice(1)) : null
      if (!target) return
      const folded = /^#(finding|event)-/.test(hash)
      const details = folded ? (target instanceof HTMLDetailsElement ? target : target.querySelector('details')) : null
      if (details) details.open = true
      // A link followed within the page is scrolled by the browser; one that opened the page is not.
      if (scroll) target.scrollIntoView()
      if (details) requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
    }
    /*
     * A new tab takes its address from this one. The year is put there just long enough for the
     * browser to read it, then taken back, so this page does not change.
     */
    // Two lends before the first is taken back must still restore the address as it was before either.
    let beforeLend: string | null = null
    const lendYear = (year: string) => {
      beforeLend ??= window.location.href
      const lent = new URL(window.location.href)
      lent.searchParams.set('year', year)
      window.history.replaceState(window.history.state, '', lent)
      window.setTimeout(() => {
        if (beforeLend !== null && window.location.href === lent.href) {
          window.history.replaceState(window.history.state, '', beforeLend)
          beforeLend = null
        }
      })
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.<HTMLElement>('a[href^="#"]')
      if (!link) return
      const href = link.getAttribute('href')!
      const year = link.getAttribute('data-year')
      if (opensElsewhere(event)) {
        if (year) lendYear(year)
        return
      }
      if (year) selectYear(year)
      if (href !== window.location.hash) window.history.replaceState({ from: origins.push(link) - 1 }, '')
      reveal(href)
    }
    const onPop = (event: PopStateEvent) => {
      const from: unknown = event.state?.from
      const link = typeof from === 'number' ? origins[from] : undefined
      if (!link?.isConnected) return
      returnedTo = window.location.hash
      link.focus({ preventScroll: true })
    }
    const onHash = () => {
      // Going back has already put the reader where they were.
      if (returnedTo !== window.location.hash) reveal(window.location.hash)
      returnedTo = null
    }
    // A middle click does not fire "click".
    const onAuxClick = (event: MouseEvent) => event.button === 1 && onClick(event)
    reveal(window.location.hash, true)
    document.addEventListener('click', onClick)
    document.addEventListener('auxclick', onAuxClick)
    window.addEventListener('popstate', onPop)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('auxclick', onAuxClick)
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('hashchange', onHash)
    }
  }, [selectYear])
}
