import { Suspense, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useI18n } from '../../i18n'
import { useCastVariables, useLomeSun } from '../../lib/sun'
import { Footer } from './Footer'
import { Header } from './Header'
import { ScrollTotal } from './ScrollTotal'

// Avec l'API View Transitions, c'est elle qui anime le changement de page (voir index.css)
const nativeTransitions = typeof document !== 'undefined' && 'startViewTransition' in document

/** Remonte en haut à chaque page, ou défile vers l'ancre (#projects…) */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  // useLayoutEffect : le défilement est appliqué avant la capture de la transition de page
  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'instant' })
        return
      }
      // Contenu pas encore monté (chargement à la demande) : on réessaie au frame suivant
      const id = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
      return () => cancelAnimationFrame(id)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export function Layout() {
  const { t, lang } = useI18n()
  const { pathname } = useLocation()
  // Toutes les ombres du site tombent dans le sens du soleil de Lomé, à l'heure de la visite
  useCastVariables(useLomeSun(lang))

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-on-signal"
      >
        {t.a11y.skip}
      </a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Suspense fallback={<div className="min-h-[70vh]" />}>
          {/* Transition de page : fondu court à chaque changement de route */}
          <motion.div
            key={pathname}
            initial={nativeTransitions ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <Outlet />
          </motion.div>
        </Suspense>
      </main>
      <Footer />
      <ScrollTotal />
    </>
  )
}
