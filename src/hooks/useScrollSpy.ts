import { useEffect, useState } from 'react'

/** True while the element with this id is still underneath the fixed nav bar. */
export function useIsUnderNav(id: string, navHeight = 64): boolean {
  const [under, setUnder] = useState(true)

  useEffect(() => {
    const el = document.getElementById(id)
    if (!el) return
    let frame = 0
    const check = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setUnder(el.getBoundingClientRect().bottom > navHeight))
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [id, navHeight])

  return under
}

/**
 * The id of the section currently in the middle of the screen, for highlighting
 * nav links. While the top section (the hero) is there, no link is active.
 */
export function useActiveSection(ids: string[], topId = 'top'): string | null {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(',')

  useEffect(() => {
    const sections = [topId, ...key.split(',')].flatMap((id) => document.getElementById(id) ?? [])
    // An observer only reports the sections that changed, so remember the
    // latest state of every section and work the answer out from all of them.
    // Going by whichever change arrives last gets stuck when a section changes
    // size, e.g. when the hero shrinks after the experiment.
    const inBand = new Map<Element, boolean>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) inBand.set(entry.target, entry.isIntersecting)
        // Right at a boundary two sections share the band; the hero wins.
        const current = sections.find((s) => inBand.get(s))
        if (current) setActive(current.id === topId ? null : current.id)
      },
      // Only a thin band across the middle of the viewport counts as "in view".
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [key, topId])

  return active
}
