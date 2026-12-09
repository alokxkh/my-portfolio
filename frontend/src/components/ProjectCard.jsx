import { createElement } from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({
  number,
  title,
  summary,
  technologies,
  repository,
  Icon,
}) {
  return (
    <article className="project-card">
      <div className="project-art" aria-hidden="true">
        <span className="project-number">{number}</span>
        <span className="project-art-rule" />
        {createElement(Icon, {
          className: 'project-icon',
          size: 30,
          strokeWidth: 1.45,
          'aria-hidden': true,
        })}
        <span className="project-art-caption">Selected work</span>
      </div>

      <div className="project-content">
        <h3>{title}</h3>
        <p>{summary}</p>
        <ul className="tag-list" aria-label={title + ' technologies'}>
          {technologies.map((technology) => (
            <li className="tag" key={technology}>{technology}</li>
          ))}
        </ul>
        {repository && (
          <a
            className="text-link project-link"
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
          >
            View repository <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}
