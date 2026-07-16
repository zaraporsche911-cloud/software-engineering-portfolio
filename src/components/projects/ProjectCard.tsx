import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../../types/portfolio'
import { GitHubIcon } from '../ui/BrandIcons'
import { StatusBadge } from '../ui/StatusBadge'
import { ProjectVisual } from './ProjectVisual'

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={`project-card ${featured ? 'project-card--featured' : ''}`}>
      <div className="project-card__content">
        <div className="project-card__meta">
          <StatusBadge status={project.status} />
          <span>{project.eyebrow}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.technologies.slice(0, featured ? 6 : 4).map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-card__actions">
          <Link className="text-link" to={`/projects/${project.slug}`}>
            Case study <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {project.githubUrl ? (
            <a className="icon-link" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
              <GitHubIcon width={17} height={17} /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ) : (
            <span className="muted-action">Repository after build</span>
          )}
          {project.demoUrl ? (
            <a className="icon-link" href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={13} aria-hidden="true" /></a>
          ) : (
            <span className="muted-action">{project.status === 'flagship' ? 'Local demo' : 'Demo after build'}</span>
          )}
        </div>
      </div>
      <ProjectVisual project={project} compact={!featured} />
    </article>
  )
}
