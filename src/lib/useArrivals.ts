import { useEffect } from 'react'

/*
 * Makes in-page links arrive somewhere useful: the target's folded content is opened and focused,
 * and a link carrying data-year first selects that year in the charts.
 */
export function useArrivals(selectYear: (year: string) => void) {
  useEffect(() => {
    const reveal = (hash: string) => {
      const target = /^#(finding|event)-/.test(hash) ? document.getElementById(hash.slice(1)) : null
      const details = target instanceof HTMLDetailsElement ? target : target?.querySelector('details')
      if (!details) return
      details.open = true
      requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href^="#"]')
      if (!link) return
      const year = link.getAttribute('data-year')
      if (year) selectYear(year)
      reveal(link.getAttribute('href')!)
    }
    const onHash = () => reveal(window.location.hash)
    onHash()
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [selectYear])
}
