import { BriefcaseBusiness } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { experience } from '../data/experience'

export function ExperienceSection() {
  return (
    <section className="section" id="experience">
      <div className="shell experience-layout">
        <SectionHeading
          eyebrow="Experience"
          title="Applied engineering, documented honestly."
          description="Independent product work that demonstrates how I approach architecture, delivery, and operational problems."
        />
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.title}>
              <div className="timeline-item__marker"><BriefcaseBusiness size={18} aria-hidden="true" /></div>
              <div className="timeline-item__header">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.organization}</p>
                </div>
                <span>{item.period}</span>
              </div>
              <p className="timeline-item__description">{item.description}</p>
              <ul>
                {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
