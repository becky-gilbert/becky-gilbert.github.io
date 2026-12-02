import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useActiveSection, useIsUnderNav } from '../hooks/useScrollSpy'
import './Nav.css'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'open-source', label: 'Open source' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const onStage = useIsUnderNav('top')
  // Teaching has no link of its own, but watching it stops "Research" staying
  // highlighted while you scroll past it.
  const active = useActiveSection([...LINKS.map((l) => l.id), 'teaching'])
  const [open, setOpen] = useState(false)

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const classes = ['nav', onStage && 'nav--on-stage', open && 'nav--open'].filter(Boolean).join(' ')

  return (
    <header className={classes}>
      <div className="nav__inner">
        <a className="nav__home" href="#top" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav aria-label="Sections">
          <ul id="nav-links" className="nav__links">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
