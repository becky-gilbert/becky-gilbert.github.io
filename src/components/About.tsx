import { useState } from 'react'
import { about, profile } from '../data/profile'
import { Section } from './Section'
import './About.css'

export function About() {
  return (
    <Section id="about" title="About" aside={<Photo />}>
      {about.intro.map((text, i) => (
        <p key={i} className={i === 0 ? 'lede' : undefined}>
          {text}
        </p>
      ))}

      <p>{about.focusIntro}</p>
      <ul className="about__focus">
        {about.focus.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {about.outro.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
    </Section>
  )
}

// If the photo is missing or fails to load, show initials instead.
function Photo() {
  // useState remembers a value between renders. Calling setFailed re-renders
  // the component with the new value.
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="about__photo about__photo--monogram" aria-hidden="true">
        BG
      </div>
    )
  }

  return (
    <img
      className="about__photo"
      src={profile.photo}
      alt={profile.name}
      width={480}
      height={480}
      onError={() => setFailed(true)}
    />
  )
}
