import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@fontsource-variable/bricolage-grotesque/index.css'
import './styles/app.css'
import App from './App'

// A refresh always starts at the top of the page. The browser must not restore the old
// scroll position, and a #section left in the address by an in-page link (e.g. /#work)
// is dropped on reload. A shared link like /#contact still opens at that section.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
const nav = performance.getEntriesByType?.('navigation')?.[0]
if (nav?.type === 'reload' && location.hash) history.replaceState(history.state, '', location.pathname + location.search)
window.scrollTo(0, 0)

// Static SEO tags in index.html serve crawlers; React's per-page tags replace them at runtime.
document.querySelectorAll('[data-seo]').forEach((el) => el.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
