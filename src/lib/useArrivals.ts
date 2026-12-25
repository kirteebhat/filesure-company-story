import { useEffect } from 'react'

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
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.<HTMLElement>('a[href^="#"]')
      if (!link) return
      const href = link.getAttribute('href')!
      const year = link.getAttribute('data-year')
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
    reveal(window.location.hash, true)
    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onPop)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('hashchange', onHash)
    }
  }, [selectYear])
}
