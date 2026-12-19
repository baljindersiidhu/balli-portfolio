import { AppShell } from '@astryxdesign/core/AppShell'
import { LinkProvider } from '@astryxdesign/core/Link'
import { Theme } from '@astryxdesign/core/theme'
import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { defaultThemeSlug, themes } from './astryx-themes'
import AppLink from './components/layout/AppLink'
import SiteFooter from './components/layout/SiteFooter'
import ClickSpark from './components/reactbits/ClickSpark'
import SiteNav from './components/layout/SiteNav'
import { useTheme } from './hooks/useTheme'
import { scrollToId, scrollToTop } from './lib/scroll'
import Home from './pages/Home'

// Case studies and 404 are split into their own chunks.
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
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
  const { mode, toggle } = useTheme()

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const warm = () => import('./pages/CaseStudy')
    const id = window.requestIdleCallback ? window.requestIdleCallback(warm) : window.setTimeout(warm, 300)
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id))
  }, [])

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <LinkProvider component={AppLink}>
        <ScrollManager />
        {/* React Bits ClickSpark: a small burst of sparks wherever you click */}
        <ClickSpark sparkColor={mode === 'dark' ? '#c0cba9' : '#5f7a1c'} sparkSize={10} sparkRadius={22} sparkCount={8} duration={450}>
        <AppShell height="auto" variant="surface" topNav={<SiteNav mode={mode} onToggleMode={toggle} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/work/:slug"
              element={
                <Suspense fallback={null}>
                  <CaseStudy />
                </Suspense>
              }
            />
            <Route
              path="*"
              element={
                <Suspense fallback={null}>
                  <NotFound />
                </Suspense>
              }
            />
          </Routes>
        </AppShell>
        <SiteFooter />
        </ClickSpark>
      </LinkProvider>
    </Theme>
  )
}
