import {
  conferenceTalks,
  funding,
  invitedTalks,
  methodsTalks,
  researchPublications,
  softwarePublications,
  type Talk,
} from '../../data/publications'
import { LinkList } from '../LinkList'
import { Section } from '../Section'
import { HighlightMe, Publications, type PublicationGroup } from './Publications'
import './Research.css'

// Defined outside the component, so it's built once rather than on every render.
const publicationGroups: PublicationGroup[] = [
  { heading: 'Research software and methods', items: softwarePublications },
  { heading: 'Research articles', items: researchPublications },
]

export function Research() {
  return (
    <Section id="research" title="Research">
      <p className="lede">
        Before working on research software full time, I studied how people understand spoken
        language and how they remember sequences.
      </p>

      <div className="interests">
        <div>
          <h3>Words with more than one meaning</h3>
          <p>
            Many common words are ambiguous: think of the bark of a dog and the bark of a tree. I
            studied how listeners settle on the right meaning, and how recent experience with a word
            changes which meaning comes to mind first. At the MRC Cognition and Brain Sciences Unit,
            this extended to the brain networks that support understanding ambiguous speech. Much of
            this work used web-based experiments with large online samples.
          </p>
        </div>
        <div>
          <h3>Short-term memory for timing</h3>
          <p>
            My PhD looked at how precisely we remember the timing of spoken word sequences, and how
            the timing of rehearsal relates to short-term memory span.
          </p>
        </div>
      </div>

      <h3>Publications</h3>
      <Publications groups={publicationGroups} />

      <h3>Talks and posters</h3>
      {/* <details> gives an accessible show/hide with no JavaScript at all. */}
      <details className="talks">
        <summary>Talks on research methods ({methodsTalks.length})</summary>
        <TalkList talks={methodsTalks} />
      </details>
      <details className="talks">
        <summary>Conference talks and posters ({conferenceTalks.length})</summary>
        <TalkList talks={conferenceTalks} />
      </details>
      <p className="talks__invited">{invitedTalks}</p>

      <h3>Funding</h3>
      <ul className="funding">
        {funding.map((grant) => (
          <li key={grant.title}>
            <p className="funding__title">
              <strong>{grant.title}</strong>
            </p>
            <p className="funding__meta">
              {grant.amount}, {grant.years}
            </p>
            <p>{grant.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function TalkList({ talks }: { talks: Talk[] }) {
  return (
    <ol className="talks__list">
      {talks.map((talk) => (
        <li key={talk.citation}>
          <p>
            <HighlightMe text={talk.citation} />
          </p>
          {talk.links && <LinkList links={talk.links} className="pub__links" />}
        </li>
      ))}
    </ol>
  )
}
