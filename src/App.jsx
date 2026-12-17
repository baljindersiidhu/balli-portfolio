import { AnimatePresence, MotionConfig } from 'motion/react'
import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import PageTransition from './components/layout/PageTransition'
import Home from './pages/Home'
import { initSmoothScroll, scrollToId, scrollToTop } from './lib/scroll'

// Case studies and 404 are split into their own chunks.
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // wait for the incoming page to mount before scrolling to the section
      const id = hash.slice(1)
      let tries = 0
      const attempt = () => {
        if (scrollToId(id, { focus: false, immediate: true }) || tries++ > 20) return
        setTimeout(attempt, 50)
      }
      setTimeout(attempt, 60)
    } else {
      scrollToTop(true)
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    // Lenis is loaded after first paint and only on fine-pointer, motion-OK devices.
    const idle = () => {
      initSmoothScroll()
      // warm the case-study chunk so route changes never wait on the network
      import('./pages/CaseStudy')
    }
    const id = window.requestIdleCallback ? window.requestIdleCallback(idle) : window.setTimeout(idle, 300)
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id))
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />
            <Route
              path="/work/:slug"
              element={
                <Suspense fallback={<div className="min-h-screen" />}>
                  <PageTransition>
                    <CaseStudy />
                  </PageTransition>
                </Suspense>
              }
            />
            <Route
              path="*"
              element={
                <Suspense fallback={<div className="min-h-screen" />}>
                  <PageTransition>
                    <NotFound />
                  </PageTransition>
                </Suspense>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </MotionConfig>
  )
}
