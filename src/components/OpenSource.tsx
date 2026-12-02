import { openSourceSummary, projects } from '../data/openSource'
import { LinkList } from './LinkList'
import { Section } from './Section'
import './OpenSource.css'

export function OpenSource() {
  return (
    <Section id="open-source" title="Open source">
      <p className="lede">{openSourceSummary}</p>

      <ul className="projects">
        {projects.map((project) => (
          <li key={project.name} className="project">
            <h3 className="project__name">{project.name}</h3>
            <p className="project__meta">
              {project.role}, {project.years}
            </p>
            <p>{project.description}</p>
            <LinkList links={project.links} />
          </li>
        ))}
      </ul>

      {/*
        Hidden while I review the list. To bring it back, uncomment this block
        and add `codeSamples` to the import from '../data/openSource' at the top.
        The pull requests themselves are still in src/data/openSource.ts.

      <h3>Pull requests worth reading</h3>
      <p>A few changes that show how I work, from design discussion through tests and review.</p>
      <ul className="samples">
        {codeSamples.map((pr) => (
          <li key={pr.href}>
            <a href={pr.href}>
              <span className="samples__repo">
                {pr.repo} #{pr.number}
              </span>
              <span className="samples__title">{pr.title}</span>
            </a>
          </li>
        ))}
      </ul>
      */}
    </Section>
  )
}
