import { Code2, Compass, Layers3 } from 'lucide-react'
import { profile } from '../data/profile'
import { SectionHeading } from '../components/ui/SectionHeading'

const principles = [
  { icon: Layers3, title: 'Structure with purpose', text: 'Clear boundaries and naming that make the next change easier.' },
  { icon: Code2, title: 'Build the full path', text: 'From data model and API contract to interface, tests, and delivery.' },
  { icon: Compass, title: 'Solve the real workflow', text: 'Technology choices follow the user and business problem.' },
]

export function AboutSection() {
  return (
    <section className="section section--tinted" id="about">
      <div className="shell about-grid">
        <SectionHeading eyebrow="About" title="An engineer in progress, with production habits." />
        <div className="about-copy">
          <p className="about-copy__lead">{profile.summary}</p>
          <p>
            My current interests sit where backend engineering, operational software, and practical AI meet. I am building projects that show how I reason about tradeoffs—not just which libraries I can use.
          </p>
          <ul className="interest-list" aria-label="Areas of interest">
            {profile.interests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </div>
        <div className="principle-grid">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <article key={title}>
              <span className="principle-grid__number">0{index + 1}</span>
              <Icon size={20} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
