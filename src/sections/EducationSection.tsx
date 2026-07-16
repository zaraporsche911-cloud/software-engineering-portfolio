import { GraduationCap } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { education } from '../data/education'

export function EducationSection() {
  return (
    <section className="section section--tinted" id="education">
      <div className="shell">
        <SectionHeading eyebrow="Education" title="Technical foundations, still growing." />
        <div className="education-grid">
          {education.map((item) => (
            <article key={item.institution}>
              <GraduationCap size={22} aria-hidden="true" />
              <span>{item.period}</span>
              <h3>{item.institution}</h3>
              <strong>{item.program}</strong>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
