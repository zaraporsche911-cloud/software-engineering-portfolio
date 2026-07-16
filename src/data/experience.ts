import type { ExperienceItem } from '../types/portfolio'

export const experience: ExperienceItem[] = [
  {
    title: 'Full-Stack Software Engineer',
    organization: 'FleetOps Control Tower · Independent project',
    period: '2026',
    description:
      'Designed and built a production-minded fleet operations platform from the database schema through the recruiter-ready interface.',
    highlights: [
      'Structured a layered Spring Boot backend with DTOs, services, repositories, mappers, and global error handling.',
      'Implemented stateless JWT security, role-based authorization, Flyway migrations, and typed React API boundaries.',
      'Packaged the full stack with Docker Compose and added focused backend and frontend quality checks.',
    ],
  },
  {
    title: 'AI Product Exploration',
    organization: 'AI-in-a-Box · Independent research',
    period: 'Current',
    description:
      'Exploring how small businesses can turn inconsistent spreadsheets and invoices into structured, reviewable operational reports.',
    highlights: [
      'Focusing on human review, traceability, and deterministic data validation around AI-assisted extraction.',
      'Evaluating local and hosted model options with Ollama and OpenAI APIs.',
    ],
  },
]
