import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArchitectureDiagram } from '../components/projects/ArchitectureDiagram'
import { DatabaseDiagram } from '../components/projects/DatabaseDiagram'
import { ProjectVisual } from '../components/projects/ProjectVisual'
import { StatusBadge } from '../components/ui/StatusBadge'
import { GitHubIcon } from '../components/ui/BrandIcons'
import { getProjectBySlug } from '../data/projects'
import { Seo } from '../seo/Seo'

export function ProjectCaseStudyPage() {
  const { projectSlug } = useParams()
  const project = getProjectBySlug(projectSlug)

  if (!project) {
    return <Navigate to="/404" replace />
  }

  return (
    <>
      <Seo title={`${project.title} Case Study | Toufik N'sabi`} description={project.summary} />
      <main id="main-content" className="case-study">
        <header className="case-hero">
          <div className="shell">
            <Link className="back-link" to="/#projects"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
            <div className="case-hero__grid">
              <div className="case-hero__content">
                <div className="case-hero__meta"><StatusBadge status={project.status} /><span>{project.year}</span><span>{project.eyebrow}</span></div>
                <h1>{project.title}</h1>
                <p>{project.summary}</p>
                <div className="case-hero__actions">
                  {project.githubUrl ? (
                    <a className="button button--primary" href={project.githubUrl} target="_blank" rel="noreferrer">
                      View GitHub <GitHubIcon width={17} height={17} />
                    </a>
                  ) : (
                    <span className="button button--disabled" aria-disabled="true">Repository after build</span>
                  )}
                  {project.demoUrl ? (
                    <a className="button button--secondary" href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17} /></a>
                  ) : (
                    <span className="case-hero__demo-note">{project.status === 'flagship' ? 'Runs locally with Docker Compose' : 'Concept documentation only'}</span>
                  )}
                </div>
              </div>
              <ProjectVisual project={project} />
            </div>
          </div>
        </header>

        {project.status === 'planning' && (
          <div className="shell planning-note">
            <strong>Transparent project status</strong>
            <p>This case study documents the problem framing and planned engineering approach. Implementation has not started, so features and architecture below are proposals—not shipped claims.</p>
          </div>
        )}

        <section className="case-section shell case-overview" aria-labelledby="overview-heading">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 id="overview-heading">A focused product, not a feature collection.</h2>
          </div>
          <p className="case-overview__lead">{project.overview}</p>
          <article><span>01</span><h3>Business problem</h3><p>{project.businessProblem}</p></article>
          <article><span>02</span><h3>Solution</h3><p>{project.solution}</p></article>
        </section>

        <section className="case-section case-section--tinted" aria-labelledby="architecture-heading">
          <div className="shell">
            <div className="case-section__heading">
              <div><p className="eyebrow">Architecture</p><h2 id="architecture-heading">Clear boundaries from interface to data.</h2></div>
              <p>{project.status === 'flagship' ? 'A layered monolith keeps the system understandable while preserving separation of concerns.' : 'A proposed system boundary designed to keep product rules independent from AI and delivery providers.'}</p>
            </div>
            <ArchitectureDiagram project={project} />
          </div>
        </section>

        <section className="case-section shell case-split" aria-labelledby="stack-heading">
          <div>
            <p className="eyebrow">Technology stack</p>
            <h2 id="stack-heading">Tools chosen for a reason.</h2>
            <p>The stack supports typed boundaries, relational consistency, repeatable environments, and a maintainable path from local development to deployment.</p>
          </div>
          <ul className="stack-grid">
            {project.technologies.map((technology, index) => <li key={technology}><span>{String(index + 1).padStart(2, '0')}</span>{technology}</li>)}
          </ul>
        </section>

        <section className="case-section case-section--dark" aria-labelledby="features-heading">
          <div className="shell feature-layout">
            <div>
              <p className="eyebrow">{project.status === 'flagship' ? 'Product capabilities' : 'Planned scope'}</p>
              <h2 id="features-heading">The smallest useful product surface.</h2>
            </div>
            <ul className="feature-list">
              {project.features.map((feature) => <li key={feature}><Check size={17} aria-hidden="true" /><span>{feature}</span></li>)}
            </ul>
          </div>
        </section>

        <section className="case-section shell case-api" aria-labelledby="api-heading">
          <div>
            <p className="eyebrow">API overview</p>
            <h2 id="api-heading">A resource-oriented boundary.</h2>
            <p>{project.status === 'flagship' ? 'The implemented API uses versioned routes, validated DTOs, pagination, and consistent problem responses.' : 'The proposed API surface keeps workflow concepts explicit before implementation begins.'}</p>
          </div>
          <ul>
            {project.apiHighlights.map((endpoint) => {
              const [route, detail] = endpoint.split(' · ')
              return <li key={endpoint}><code>{route}</code>{detail && <span>{detail}</span>}</li>
            })}
          </ul>
        </section>

        {project.entities && project.relationships && (
          <section className="case-section case-section--tinted" aria-labelledby="database-heading">
            <div className="shell">
              <div className="case-section__heading">
                <div><p className="eyebrow">Database design</p><h2 id="database-heading">Relational concepts before tables.</h2></div>
                <p>{project.status === 'flagship' ? 'The implemented core model keeps access identities separate from operational records and makes current assignments explicit.' : 'A preliminary domain model to validate before schema implementation.'}</p>
              </div>
              <DatabaseDiagram entities={project.entities} relationships={project.relationships} />
            </div>
          </section>
        )}

        <section className="case-section shell" aria-labelledby="screenshots-heading">
          <div className="case-section__heading">
            <div><p className="eyebrow">Interface</p><h2 id="screenshots-heading">{project.screenshots ? 'A focused operational experience.' : 'Design follows implementation.'}</h2></div>
            <p>{project.screenshots ? 'The interface prioritizes clear actions, readable status, and a restrained visual hierarchy.' : 'No screenshots are presented for planned work. The product preview communicates direction without pretending the interface has shipped.'}</p>
          </div>
          {project.screenshots ? (
            <div className="screenshot-gallery">
              {project.screenshots.map((screenshot) => (
                <figure key={screenshot.src}>
                  <img src={screenshot.src} alt={screenshot.alt} loading="lazy" width={screenshot.width} height={screenshot.height} />
                  <figcaption>{screenshot.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="planned-preview"><ProjectVisual project={project} /><p>Visual direction · not a production screenshot</p></div>
          )}
        </section>

        <section className="case-section case-section--dark" aria-labelledby="lessons-heading">
          <div className="shell lessons-layout">
            <div><p className="eyebrow">{project.status === 'flagship' ? 'Lessons learned' : 'Engineering questions'}</p><h2 id="lessons-heading">The decisions behind the code.</h2></div>
            <ol>
              {project.lessons.map((lesson, index) => <li key={lesson}><span>{String(index + 1).padStart(2, '0')}</span><p>{lesson}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="case-next shell">
          <p>Continue exploring</p>
          <Link to="/#projects">View all projects <ArrowRight size={19} aria-hidden="true" /></Link>
        </section>
      </main>
    </>
  )
}

export default ProjectCaseStudyPage
