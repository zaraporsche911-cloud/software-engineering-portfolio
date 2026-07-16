import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../seo/Seo'

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found | Toufik N'sabi" description="The requested portfolio page could not be found." />
      <main id="main-content" className="not-found shell">
        <p className="not-found__code">404</p>
        <p className="eyebrow">Page not found</p>
        <h1>This route took a wrong turn.</h1>
        <p>The page may have moved, or the address may be incorrect.</p>
        <Link className="button button--primary" to="/"><ArrowLeft size={17} aria-hidden="true" /> Return home</Link>
      </main>
    </>
  )
}

export default NotFoundPage
