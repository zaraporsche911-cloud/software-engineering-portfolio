import { AboutSection } from '../sections/AboutSection'
import { ContactSection } from '../sections/ContactSection'
import { EducationSection } from '../sections/EducationSection'
import { ExperienceSection } from '../sections/ExperienceSection'
import { HeroSection } from '../sections/HeroSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { ResumeSection } from '../sections/ResumeSection'
import { SkillsSection } from '../sections/SkillsSection'
import { Seo } from '../seo/Seo'

export function HomePage() {
  return (
    <>
      <Seo
        title="Toufik N'sabi | AI Full-Stack Engineer"
        description="Portfolio of Toufik N'sabi, an AI full-stack engineer building reliable business software with Spring Boot, React, PostgreSQL, Docker, and applied AI."
      />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <ResumeSection />
        <ContactSection />
      </main>
    </>
  )
}

export default HomePage
