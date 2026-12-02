import { teachingGroups } from '../data/teaching'
import { Section } from './Section'
import './Teaching.css'

export function Teaching() {
  return (
    <Section id="teaching" title="Teaching and service">
      {teachingGroups.map((group) => (
        <div key={group.heading} className="activities">
          <h3>{group.heading}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item.title}>
                <span className="activities__years">{item.years}</span>
                <div>
                  <p className="activities__title">{item.title}</p>
                  {item.detail && <p className="activities__detail">{item.detail}</p>}
                  {item.link && (
                    <p className="activities__detail">
                      <a href={item.link.href}>{item.link.label}</a>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  )
}
