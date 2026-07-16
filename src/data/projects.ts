import type { Project } from '../types/portfolio'

export const projects: Project[] = [
  {
    slug: 'fleet-control-tower',
    title: 'Fleet Control Tower',
    eyebrow: 'Operations platform',
    status: 'flagship',
    year: '2026',
    summary:
      'A secure full-stack command center for managing vehicles, drivers, assignments, anomalies, access, and fleet KPIs.',
    overview:
      'FleetOps is a portfolio-scale business application built to demonstrate the complete engineering path from relational data modeling and secured APIs to a clear operational interface and repeatable local delivery.',
    businessProblem:
      'Fleet teams often coordinate assets, driver assignments, incidents, and access across disconnected spreadsheets or single-purpose tools. That fragmentation makes current fleet readiness difficult to understand and operational risk harder to act on.',
    solution:
      'A single role-aware workspace brings the vehicle registry, driver roster, anomaly workflow, user provisioning, and executive KPIs together. The implementation deliberately favors clear boundaries and explicit business rules over unnecessary abstraction.',
    visual: 'fleet',
    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'PostgreSQL',
      'Flyway',
      'React',
      'TypeScript',
      'TanStack Query',
      'Docker',
    ],
    features: [
      'Vehicle registry with status, manufacture year, mileage, search, filtering, and pagination.',
      'Driver roster with license tracking and one current vehicle assignment.',
      'Operational anomaly workflow with severity, status, notes, and resolution tracking.',
      'Command-center KPIs and a recent-risk feed for quick operational awareness.',
      'Stateless JWT authentication with four role-based access levels.',
      'One-time administrator bootstrap followed by admin-only user provisioning.',
    ],
    apiHighlights: [
      'POST /api/v1/auth/login · GET /api/v1/auth/me',
      '/api/v1/vehicles · paginated CRUD, search, and status filters',
      '/api/v1/drivers · roster and assignment management',
      '/api/v1/anomalies · lifecycle filtering and resolution workflow',
      'GET /api/v1/dashboard/summary · operational KPIs',
    ],
    architecture: [
      { name: 'React client', detail: 'Typed feature APIs, server-state caching, role-aware UI' },
      { name: 'REST boundary', detail: 'Validated DTOs and consistent problem responses' },
      { name: 'Spring application', detail: 'Services own transactions, authorization, and business rules' },
      { name: 'PostgreSQL', detail: 'Flyway-managed relational schema with Hibernate validation' },
    ],
    entities: [
      { name: 'AppUser', fields: 'email · password hash · role' },
      { name: 'Vehicle', fields: 'registration · status · mileage' },
      { name: 'Driver', fields: 'license · status · vehicle' },
      { name: 'Anomaly', fields: 'type · severity · status · vehicle' },
    ],
    relationships: [
      'A driver may hold one current vehicle assignment.',
      'A vehicle may be referenced by many anomalies over time.',
      'Users are authorized by role and remain separate from operational driver records.',
    ],
    screenshots: [
      {
        src: '/projects/fleet-control-tower/fleetops-login.png',
        alt: 'FleetOps sign-in screen with the product value proposition and secure login form',
        caption: 'Role-aware access begins with a focused sign-in and one-time administrator bootstrap flow.',
      },
    ],
    lessons: [
      'Authorization must be enforced at the API boundary even when the interface already hides restricted actions.',
      'Keeping transactions and business constraints in services makes controllers easier to test and reason about.',
      'Typed feature-level API modules prevent HTTP concerns from leaking into React pages.',
      'Schema migrations, environment configuration, and container orchestration are part of the product—not cleanup tasks.',
    ],
    githubUrl: 'https://github.com/zaraporsche911-cloud/fleet',
  },
  {
    slug: 'ai-reporting-assistant',
    title: 'AI Reporting Assistant',
    eyebrow: 'Applied AI concept',
    status: 'planning',
    year: 'In planning',
    summary:
      'A human-in-the-loop workspace for transforming inconsistent spreadsheets and invoices into traceable business reports.',
    overview:
      'This project is currently in product and architecture planning. Its purpose is to explore where AI meaningfully reduces repetitive reporting work while keeping validation, provenance, and human approval explicit.',
    businessProblem:
      'Small organizations often receive operational data in inconsistent spreadsheets and invoice formats. Manual cleanup is slow, while opaque AI automation can introduce errors that are difficult to audit.',
    solution:
      'The planned workflow separates deterministic validation from model-assisted extraction. Every generated value retains its source, confidence, and review status before it can appear in an approved report.',
    visual: 'reporting',
    technologies: ['React', 'TypeScript', 'Spring Boot', 'Python', 'PostgreSQL', 'OpenAI APIs', 'Ollama'],
    features: [
      'Spreadsheet and invoice ingestion with explicit file validation.',
      'Normalized records with source-level traceability.',
      'AI-assisted field mapping and anomaly explanations.',
      'Human review queue before report approval.',
      'Exportable summaries with a clear audit trail.',
    ],
    apiHighlights: [
      '/api/v1/documents · validated uploads and source metadata',
      '/api/v1/mappings · proposed and approved field mappings',
      '/api/v1/reviews · human decisions and exception handling',
      '/api/v1/reports · versioned report generation and export',
    ],
    architecture: [
      { name: 'Review workspace', detail: 'Upload, mapping, exception review, and approval' },
      { name: 'Application API', detail: 'Workflow orchestration, validation, and access rules' },
      { name: 'AI adapter', detail: 'Swappable local or hosted model integration' },
      { name: 'Structured store', detail: 'Source records, mappings, decisions, and report versions' },
    ],
    entities: [
      { name: 'SourceDocument', fields: 'type · checksum · status' },
      { name: 'ExtractedRecord', fields: 'source · schema · confidence' },
      { name: 'ReviewDecision', fields: 'record · reviewer · decision' },
      { name: 'Report', fields: 'period · version · approval' },
    ],
    relationships: [
      'A source document produces many extracted records.',
      'Each record can collect review decisions without losing its original value.',
      'Approved records are assembled into versioned reports.',
    ],
    lessons: [
      'Validate the reporting workflow with users before choosing the final model or extraction stack.',
      'Keep model providers behind a narrow adapter so product rules do not depend on one vendor.',
      'Require evidence and human approval for values that affect business decisions.',
    ],
  },
  {
    slug: 'operations-kpi-saas',
    title: 'Operations KPI SaaS',
    eyebrow: 'Business software concept',
    status: 'planning',
    year: 'In planning',
    summary:
      'A focused SaaS workspace for defining operational metrics, tracking performance, and explaining changes over time.',
    overview:
      'This concept is reserved as a future product after the FleetOps portfolio release. It is intentionally presented as planned work so the portfolio distinguishes shipped engineering from product direction.',
    businessProblem:
      'Teams frequently calculate the same operational KPIs in separate spreadsheets, producing inconsistent definitions, duplicated effort, and reporting that is difficult to compare across periods.',
    solution:
      'The proposed product centralizes metric definitions, source mappings, reporting periods, and commentary in one small, auditable workspace rather than trying to become a general-purpose analytics platform.',
    visual: 'kpi',
    technologies: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    features: [
      'Reusable KPI definitions with owners and calculation notes.',
      'Period-based data entry and validation.',
      'Target-versus-actual reporting with trend context.',
      'Commentary and approval workflow for published periods.',
      'Exportable management summary.',
    ],
    apiHighlights: [
      '/api/v1/metrics · definition and ownership',
      '/api/v1/periods · reporting lifecycle and approval',
      '/api/v1/observations · validated target and actual values',
      '/api/v1/summaries · period comparison and management export',
    ],
    architecture: [
      { name: 'React workspace', detail: 'Metric definitions, reporting periods, and summaries' },
      { name: 'Spring API', detail: 'Calculations, workflow rules, and validation' },
      { name: 'Relational model', detail: 'Definitions, targets, observations, and approvals' },
      { name: 'Delivery layer', detail: 'Containerized local and hosted environments' },
    ],
    entities: [
      { name: 'Workspace', fields: 'name · members · settings' },
      { name: 'MetricDefinition', fields: 'owner · formula · unit' },
      { name: 'ReportingPeriod', fields: 'range · status · approver' },
      { name: 'Observation', fields: 'metric · period · value' },
    ],
    relationships: [
      'A workspace owns metric definitions and reporting periods.',
      'Each metric records one observation per reporting period.',
      'Periods move through draft, review, and approved states.',
    ],
    lessons: [
      'Start with one clear operational reporting workflow rather than a broad analytics feature set.',
      'Treat metric definitions and calculation rules as first-class domain concepts.',
      'Design comparison and approval behavior before investing in visualization variety.',
    ],
  },
]

export function getProjectBySlug(slug: string | undefined) {
  return projects.find((project) => project.slug === slug)
}
