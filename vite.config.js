import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const BASE = '/porter_web/'

/** Redirect bare `/` to the public base so refresh/open never shows Vite's base warning. */
function redirectToBase() {
  const redirect = (req, res, next) => {
    const url = req.url || '/'
    if (url === '/' || url === '') {
      res.statusCode = 302
      res.setHeader('Location', BASE)
      res.end()
      return
    }
    next()
  }

  return {
    name: 'redirect-to-base',
    configureServer(server) {
      server.middlewares.use(redirect)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), redirectToBase()],
  base: BASE,
  server: {
    open: BASE,
  },
  preview: {
    open: BASE,
  },
})
