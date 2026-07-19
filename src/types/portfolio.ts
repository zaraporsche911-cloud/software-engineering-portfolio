export type ProjectStatus = 'flagship' | 'planning'

export interface ProjectScreenshot {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface ProjectEntity {
  name: string
  fields: string
}

export interface Project {
  slug: string
  title: string
  eyebrow: string
  status: ProjectStatus
  year: string
  summary: string
  overview: string
  businessProblem: string
  solution: string
  visual: 'fleet' | 'reporting' | 'kpi'
  technologies: string[]
  features: string[]
  apiHighlights: string[]
  architecture: Array<{ name: string; detail: string }>
  entities?: ProjectEntity[]
  relationships?: string[]
  screenshots?: ProjectScreenshot[]
  lessons: string[]
  githubUrl?: string
  demoUrl?: string
}

export interface ExperienceItem {
  title: string
  organization: string
  period: string
  description: string
  highlights: string[]
}

export interface EducationItem {
  institution: string
  program: string
  period: string
  description: string
}
