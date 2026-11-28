import { lazy, useEffect, type ComponentType } from 'react'
import type { RouteObject } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Layout } from './components/layout/Layout'
import { I18nProvider } from './i18n'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

// Page détail chargée à la demande, puis préchargée pendant un temps mort :
// une fois le module en mémoire, on la rend sans Suspense, ce qui permet
// à la transition de page (View Transitions) de capturer directement la nouvelle page.
let LoadedDetail: ComponentType | null = null
const loadDetail = () =>
  import('./pages/ProjectDetail').then((m) => {
    LoadedDetail = m.default
    return m
  })
const LazyDetail = lazy(loadDetail)

function ProjectDetailRoute() {
  return LoadedDetail ? <LoadedDetail /> : <LazyDetail />
}

function Root() {
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500))
    idle(() => void loadDetail())
  }, [])

  return (
    <I18nProvider>
      {/* Respecte prefers-reduced-motion pour toutes les animations */}
      <MotionConfig reducedMotion="user">
        <Layout />
      </MotionConfig>
    </I18nProvider>
  )
}

/** Routes « data » : nécessaires pour <Link viewTransition> (transitions de page natives) */
export const routes: RouteObject[] = [
  {
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: 'projects/:slug', element: <ProjectDetailRoute /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
