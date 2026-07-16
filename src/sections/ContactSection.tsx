import { ArrowUpRight, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons'
import { profile } from '../data/profile'

const contactLinks = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'GitHub', value: 'zaraporsche911-cloud', href: profile.githubUrl, icon: GitHubIcon },
  { label: 'LinkedIn', value: 'Toufik N\'sabi', href: profile.linkedinUrl, icon: LinkedInIcon },
]

export function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="shell contact-card">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build software that earns its complexity.</h2>
          <p>I am interested in software engineering opportunities where I can contribute, learn quickly, and work on products with real users and clear operational value.</p>
        </div>
        <div className="contact-links">
          {contactLinks.map(({ label, value, href, icon: Icon }) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
              <span><Icon width={19} height={19} aria-hidden="true" /></span>
              <span><small>{label}</small>{value}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
