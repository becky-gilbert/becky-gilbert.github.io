import { about, profile } from '../data/profile'
import { LinkList } from './LinkList'
import { Section } from './Section'
import './Contact.css'

export function Contact() {
  const [user, domain] = profile.email.split('@')
  return (
    <Section id="contact" title="Contact" className="contact">
      <p className="lede">{about.contact}</p>
      <p>
        <a className="contact__email" href={`mailto:${profile.email}`}>
          {user}
          {/* <wbr> marks a good place to wrap if the address doesn't fit on one line. */}
          <wbr />@{domain}
        </a>
      </p>
      <LinkList links={profile.links} className="contact__links" />
    </Section>
  )
}
