import { ArrowRight, LockKeyhole } from 'lucide-react'
import type { Project } from '../../types/portfolio'

export function ArchitectureDiagram({ project }: { project: Project }) {
  return (
    <div className="architecture-diagram">
      <div className="architecture-diagram__flow">
        {project.architecture.map((layer, index) => (
          <div className="architecture-diagram__step" key={layer.name}>
            <div>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{layer.name}</strong>
              <p>{layer.detail}</p>
            </div>
            {index < project.architecture.length - 1 && <ArrowRight aria-hidden="true" />}
          </div>
        ))}
      </div>
      <p className="architecture-diagram__note">
        <LockKeyhole size={17} aria-hidden="true" />
        {project.status === 'flagship'
          ? 'Security and validation are enforced across the HTTP and application boundaries.'
          : 'Security, validation, and provider boundaries are explicit in the planned design.'}
      </p>
    </div>
  )
}
