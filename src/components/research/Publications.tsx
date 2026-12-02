import { Fragment } from 'react'
import type { Publication } from '../../data/publications'
import { LinkList } from '../LinkList'

const ME = 'Gilbert, R. A.'

/** Shows a citation with my name in bold. */
export function HighlightMe({ text }: { text: string }) {
  const parts = text.split(ME)
  return parts.map((part, i) => (
    // Fragment groups elements without adding an extra DOM node.
    <Fragment key={i}>
      {i > 0 && <strong>{ME}</strong>}
      {part}
    </Fragment>
  ))
}

export interface PublicationGroup {
  heading: string
  items: Publication[]
}

export function Publications({ groups }: { groups: PublicationGroup[] }) {
  return (
    <div className="pubs">
      {groups.map((group) => (
        // A Fragment with a key: each group is a heading and a list, side by side.
        <Fragment key={group.heading}>
          <h4 className="pubs__heading">{group.heading}</h4>
          <ol className="pubs__list">
            {group.items.map((pub) => (
              <PublicationItem key={pub.title} pub={pub} />
            ))}
          </ol>
        </Fragment>
      ))}
    </div>
  )
}

function PublicationItem({ pub }: { pub: Publication }) {
  return (
    <li className="pub">
      <p className="pub__cite">
        <HighlightMe text={pub.authors} /> ({pub.year}). {pub.title}. <cite>{pub.venue}</cite>
        {pub.details && `, ${pub.details}`}.
      </p>
      {pub.links.length > 0 && <LinkList links={pub.links} className="pub__links" />}
    </li>
  )
}
