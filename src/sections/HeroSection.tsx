import { ArrowDown, ArrowRight, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons'
import { profile } from '../data/profile'

export function HeroSection() {
  return (
    <section className="hero shell" aria-labelledby="hero-heading">
      <div className="hero__content">
        <div className="availability-pill"><span /> Based in {profile.location} · Focused on engineering opportunities</div>
        <p className="hero__role">{profile.role}</p>
        <h1 id="hero-heading">{profile.headline}</h1>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__actions">
          <Link className="button button--primary" to="/#projects">
            View projects <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a className="button button--secondary" href={profile.resumeUrl} download>
            Resume <Download size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="hero__socials" aria-label="Professional profiles">
          <a href={profile.githubUrl} target="_blank" rel="noreferrer"><GitHubIcon width={17} height={17} /> GitHub <ArrowUpRight size={12} /></a>
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer"><LinkedInIcon width={17} height={17} /> LinkedIn <ArrowUpRight size={12} /></a>
        </div>
      </div>

      <aside className="hero-console" aria-label="Current engineering focus">
        <div className="hero-console__top">
          <span /><span /><span />
          <small>current-focus.ts</small>
        </div>
        <div className="hero-console__body">
          <p><i>const</i> engineer = {'{'}</p>
          <p className="indent"><b>name:</b> <em>&quot;Toufik N&apos;sabi&quot;</em>,</p>
          <p className="indent"><b>focus:</b> [</p>
          <p className="indent-2"><em>&quot;business software&quot;</em>,</p>
          <p className="indent-2"><em>&quot;secure APIs&quot;</em>,</p>
          <p className="indent-2"><em>&quot;applied AI&quot;</em></p>
          <p className="indent">],</p>
          <p className="indent"><b>principle:</b> <em>&quot;clarity over complexity&quot;</em></p>
          <p>{'}'}</p>
        </div>
        <div className="hero-console__footer">
          <span><MapPin size={14} aria-hidden="true" /> Morocco</span>
          <span>Java · React · AI</span>
        </div>
      </aside>

      <a className="hero__scroll" href="#about">
        Explore the work <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  )
}
