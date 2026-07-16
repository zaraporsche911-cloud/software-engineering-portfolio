import type { ProjectStatus } from '../../types/portfolio'

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`status-badge status-badge--${status}`}>
      <span aria-hidden="true" />
      {status === 'flagship' ? 'Built project' : 'In planning'}
    </span>
  )
}
