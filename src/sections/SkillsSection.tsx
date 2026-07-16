import { Bot, Braces, Database, ServerCog, ShipWheel } from 'lucide-react'
import { skillGroups } from '../data/skills'
import { SectionHeading } from '../components/ui/SectionHeading'

const icons = [ServerCog, Braces, Database, ShipWheel, Bot]

export function SkillsSection() {
  return (
    <section className="section" id="skills">
      <div className="shell">
        <SectionHeading
          eyebrow="Technical toolkit"
          title="A practical full-stack foundation."
          description="Tools I use to build secure business systems, grouped by the engineering responsibility they support."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index]
            return (
              <article className="skill-card" key={group.title}>
                <Icon size={22} aria-hidden="true" />
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
