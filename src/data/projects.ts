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
        width: 1294,
        height: 578,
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
    eyebrow: 'Secure AI reporting',
    status: 'flagship',
    year: '2026',
    summary:
      'A secure natural-language reporting workspace that turns fleet questions into validated, deterministic reports with grounded AI explanations.',
    overview:
      'The second application in the FleetOps suite gives operations teams a conversational reporting interface without allowing a language model to query operational data directly. Fleet Control Tower remains the source of truth while this application owns reporting history, conversations, saved reports, prompts, preferences, and audit records.',
    businessProblem:
      'Static dashboards cannot anticipate every fleet question, but unrestricted text-to-SQL exposes credentials, weakens authorization, and can produce incorrect business answers that are difficult to reproduce.',
    solution:
      'The application converts a question into a typed report intent, validates its schema, business rules, role, and adapter capabilities, then executes deterministic calculations against authorized fleet data. AI is isolated behind a provider port and receives only the supported schema or completed report result.',
    visual: 'reporting',
    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'PostgreSQL',
      'React',
      'TypeScript',
      'Testcontainers',
      'Docker',
    ],
    features: [
      'Natural-language questions become typed intents guarded by schema, business, role, and capability validation.',
      'Eighteen operational report definitions execute deterministic KPI, row, and chart calculations.',
      'Provider-independent AI integration supports OpenAI, Azure OpenAI, Ollama, and a deterministic mock.',
      'Conversation context, report history, saved reports, reruns, favorites, pins, and CSV/PDF export.',
      'Stateless JWT security, five roles, prompt-injection guardrails, audit logging, and correlation IDs.',
      'Live Fleet Control Tower and independent mock adapters advertise only the capabilities they support.',
    ],
    apiHighlights: [
      'POST /api/v1/assistant/query · guarded natural-language report execution',
      '/api/v1/reports · catalogue, history, rerun, CSV, and PDF',
      '/api/v1/conversations · user-owned reporting context',
      '/api/v1/saved-reports · saved report lifecycle',
      '/api/v1/admin · users, providers, prompts, health, and audit',
    ],
    architecture: [
      { name: 'React workspace', detail: 'Typed APIs, server-state caching, report visualization, and role-aware routes' },
      { name: 'Spring application', detail: 'Use-case orchestration, transactions, authorization, and audit' },
      { name: 'Reporting engine', detail: 'Typed catalogue, validators, executors, and deterministic calculations' },
      { name: 'External ports', detail: 'Provider-independent AI and Fleet Control Tower anti-corruption adapters' },
    ],
    entities: [
      { name: 'AppUser', fields: 'email · password hash · role' },
      { name: 'Conversation', fields: 'owner · title · messages' },
      { name: 'GeneratedReport', fields: 'intent · result · status · provider' },
      { name: 'SavedReport', fields: 'owner · snapshot · favorite · pinned' },
    ],
    relationships: [
      'A user owns conversations, report history, saved reports, and preferences.',
      'A conversation contains messages and contextualizes generated reports.',
      'Saved reports reference immutable point-in-time report snapshots.',
      'Operational fleet records remain in Fleet Control Tower and are never duplicated here.',
    ],
    screenshots: [
      {
        src: '/projects/ai-reporting-assistant/ai-reporting-assistant.png',
        alt: 'AI Reporting Assistant showing a completed fleet report with grounded summary, metadata, KPIs, and export actions',
        caption: 'A completed mock-data report makes the AI boundary, deterministic output, execution metadata, and export workflow visible.',
        width: 1177,
        height: 871,
      },
    ],
    lessons: [
      'Typed intents make AI-assisted reporting safer and more testable than executing generated SQL.',
      'Business calculations must remain deterministic; AI should interpret questions and explain grounded results.',
      'Capability-advertising adapters turn incomplete integrations into explicit, understandable product behavior.',
      'Container-level verification catches runtime configuration and health-check problems that unit tests cannot.',
    ],
    githubUrl: 'https://github.com/zaraporsche911-cloud/ai-reporting-assistant',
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
