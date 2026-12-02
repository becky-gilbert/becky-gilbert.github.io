import type { ReactNode } from 'react'
import './Section.css'

interface SectionProps {
  id: string
  title: string
  // Optional extra content for the heading column, like a photo.
  aside?: ReactNode
  className?: string
  // `children` is whatever goes between <Section> and </Section>.
  children: ReactNode
}

// Every content section shares this layout: a sticky heading column on the
// left (on wide screens) and the body text on the right.
export function Section({ id, title, aside, className = '', children }: SectionProps) {
  const headingId = `${id}-title`
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={headingId}>
      <div className="section__inner">
        <div className="section__head">
          <h2 id={headingId} className="section__title">
            {title}
          </h2>
          {aside}
        </div>
        <div className="section__body">{children}</div>
      </div>
    </section>
  )
}
