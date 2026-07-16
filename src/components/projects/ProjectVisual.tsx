import type { Project } from '../../types/portfolio'

export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className={`project-visual project-visual--${project.visual} ${compact ? 'project-visual--compact' : ''}`} aria-hidden="true">
      <div className="project-visual__window">
        <div className="project-visual__toolbar">
          <span />
          <span />
          <span />
          <small>{project.visual === 'fleet' ? 'fleetops.local' : project.visual === 'reporting' ? 'reports.workspace' : 'metrics.workspace'}</small>
        </div>
        {project.visual === 'fleet' && <FleetPreview />}
        {project.visual === 'reporting' && <ReportingPreview />}
        {project.visual === 'kpi' && <KpiPreview />}
      </div>
    </div>
  )
}

function FleetPreview() {
  return (
    <div className="fleet-preview">
      <div className="fleet-preview__sidebar">
        <strong>FO</strong>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="fleet-preview__content">
        <div className="preview-heading"><span /><b /></div>
        <div className="fleet-preview__metrics">
          <span><i />24<small>Vehicles</small></span>
          <span><i />19<small>Drivers</small></span>
          <span><i />4<small>Open risks</small></span>
        </div>
        <div className="fleet-preview__lower">
          <div className="preview-donut"><span>78%</span></div>
          <div className="preview-list"><i /><i /><i /></div>
        </div>
      </div>
    </div>
  )
}

function ReportingPreview() {
  return (
    <div className="reporting-preview">
      <div className="reporting-preview__title"><span /><b /></div>
      <div className="reporting-preview__pipeline">
        <div><span>01</span><i>Source files</i></div>
        <b>→</b>
        <div><span>02</span><i>Validate</i></div>
        <b>→</b>
        <div><span>03</span><i>Review</i></div>
      </div>
      <div className="reporting-preview__table">
        <span /><span /><span /><span />
      </div>
    </div>
  )
}

function KpiPreview() {
  return (
    <div className="kpi-preview">
      <div className="kpi-preview__top"><span /><b /></div>
      <div className="kpi-preview__stats">
        <div><small>On-time rate</small><strong>94.2%</strong><i>+4.8%</i></div>
        <div><small>Cycle time</small><strong>3.4d</strong><i>−0.6d</i></div>
      </div>
      <div className="kpi-preview__chart">
        {[38, 52, 45, 66, 58, 78, 86].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
      </div>
    </div>
  )
}
