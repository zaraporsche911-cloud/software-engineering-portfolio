import { SectionHeading } from '../components/ui/SectionHeading'
import { ProjectCard } from '../components/projects/ProjectCard'
import { projects } from '../data/projects'

export function ProjectsSection() {
  const [flagship, ...plannedProjects] = projects

  return (
    <section className="section section--dark" id="projects">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects are the proof."
          description="One completed flagship application, followed by two deliberately scoped product directions. Status is shown clearly so shipped work and future thinking are never confused."
        />
        <div className="projects-stack">
          <ProjectCard project={flagship} featured />
          <div className="projects-grid">
            {plannedProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
