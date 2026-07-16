import { Outlet } from 'react-router-dom'
import { ScrollManager } from './ScrollManager'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ScrollManager />
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </>
  )
}
