import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../../data/profile'

const navigation = [
  { label: 'About', hash: 'about' },
  { label: 'Skills', hash: 'skills' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Experience', hash: 'experience' },
  { label: 'Contact', hash: 'contact' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location.pathname, location.hash])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="brand-mark" to="/" aria-label="Toufik N'sabi — home">
          <span>{profile.initials}</span>
          <span className="brand-mark__label">
            Toufik N&apos;sabi
            <small>Software engineer</small>
          </span>
        </Link>

        <nav className="desktop-navigation" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.hash} to={`/#${item.hash}`}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a className="header-contact" href={`mailto:${profile.email}`}>
          Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
          <div className="shell">
            {navigation.map((item) => (
              <Link key={item.hash} to={`/#${item.hash}`}>
                {item.label}
              </Link>
            ))}
            <a href={`mailto:${profile.email}`}>Email Toufik</a>
          </div>
        </nav>
      )}
    </header>
  )
}
