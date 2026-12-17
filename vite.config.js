import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

/** Fills %SITE_URL% and %JSON_LD% in index.html from the env + data files. */
function siteMeta(mode) {
  return {
    name: 'site-meta',
    async transformIndexHtml(html) {
      const env = loadEnv(mode, process.cwd(), 'VITE_')
      if (env.VITE_SITE_URL) process.env.VITE_SITE_URL = env.VITE_SITE_URL
      const { site } = await import('./src/data/site.js')
      const { siteJsonLd } = await import('./src/lib/schema.js')
      const url = (env.VITE_SITE_URL || site.url).replace(/\/$/, '')
      const json = JSON.stringify(siteJsonLd(site, url)).replace(/</g, '\\u003c')
      return html.replaceAll('%SITE_URL%', url).replace('%JSON_LD%', json)
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), siteMeta(mode)],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/@astryxdesign\//.test(id)) return 'astryx'
          if (/node_modules\/(motion|framer-motion|motion-dom|motion-utils)\//.test(id)) return 'motion'
          if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(id)) return 'react'
        },
      },
    },
  },
}))
