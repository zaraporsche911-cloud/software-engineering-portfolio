import { Suspense } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'

export function App() {
  return (
    <Suspense fallback={<RouteLoadingState />}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

function RouteLoadingState() {
  return (
    <main aria-busy="true" aria-live="polite">
      <p>Loading page...</p>
    </main>
  )
}
