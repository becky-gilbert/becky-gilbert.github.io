import type { CSSProperties } from 'react'
import { earlier, roles, skills, type Role } from '../data/experience'
import { Section } from './Section'
import './Work.css'

// Colour each timeline dot by its start year, from the stage's grey for the
// oldest role to pink for the newest. CSS's color-mix() does the blending.
const starts = [...roles, ...earlier].map((r) => r.start)
const first = Math.min(...starts)
const last = Math.max(...starts)
const dotColour = (year: number) => {
  const pinkPercent = Math.round((100 * (year - first)) / (last - first || 1))
  return `color-mix(in oklab, var(--stage), var(--pink) ${pinkPercent}%)`
}

const years = (role: Role) => (role.start === role.end ? `${role.start}` : `${role.start} to ${role.end}`)

export function Work() {
  return (
    <Section id="work" title="Work">
      <ol className="timeline">
        {roles.map((role) => (
          <li
            key={`${role.start}-${role.title}`}
            className="role"
            // A CSS custom property set from JavaScript; Work.css uses it for the dot.
            style={{ '--dot': dotColour(role.start) } as CSSProperties}
          >
            <p className="role__years">{years(role)}</p>
            <h3 className="role__title">{role.title}</h3>
            <p className="role__org">{role.org}</p>
            {role.detail && <p className="role__detail">{role.detail}</p>}
            {role.points && (
              <ul className="role__points">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <ul className="earlier">
        {earlier.map((role) => (
          <li key={role.title}>
            <span className="earlier__years">{years(role)}</span>
            <span>
              <strong>{role.title}</strong>, {role.org}
            </span>
          </li>
        ))}
      </ul>

      <h3>Skills</h3>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group}>
            <dt>{s.group}</dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
