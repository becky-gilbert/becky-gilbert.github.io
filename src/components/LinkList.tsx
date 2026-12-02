import type { ExternalLink } from '../data/profile'

export function LinkList({ links, className = '' }: { links: ExternalLink[]; className?: string }) {
  return (
    <ul className={`links ${className}`}>
      {/* React needs a unique `key` on each item in a list to track it between renders. */}
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href}>{link.label}</a>
        </li>
      ))}
    </ul>
  )
}
