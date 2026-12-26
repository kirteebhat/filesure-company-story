import { useEffect, useRef, useState } from 'react'

/**
 * Becomes true once the element is within `margin` of the visible area, and stays true.
 * Without IntersectionObserver it is true at once, so nothing is left waiting.
 */
export function useNearView<T extends Element>(margin: string) {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (near || !element) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: margin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [near, margin])

  return { ref, near }
}
