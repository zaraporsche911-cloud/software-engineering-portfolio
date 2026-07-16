import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div>
          <Link className="site-footer__name" to="/">
            Toufik N&apos;sabi
          </Link>
          <p>Designed and built with React, TypeScript, and care.</p>
        </div>
        <div className="site-footer__links">
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
        <p className="site-footer__copyright">© {new Date().getFullYear()} Toufik N&apos;sabi</p>
      </div>
    </footer>
  )
}
