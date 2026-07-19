import { SectionHeading } from '../components/ui/SectionHeading'
import { ProjectCard } from '../components/projects/ProjectCard'
import { projects } from '../data/projects'

export function ProjectsSection() {
  const [featuredProject, ...additionalProjects] = projects

  return (
    <section className="section section--dark" id="projects">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects are the proof."
          description="Two completed FleetOps applications demonstrate full-stack and AI engineering; one future direction remains clearly labeled so shipped work and product thinking are never confused."
        />
        <div className="projects-stack">
          <ProjectCard project={featuredProject} featured />
          <div className="projects-grid">
            {additionalProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
