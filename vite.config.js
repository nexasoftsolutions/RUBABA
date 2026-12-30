import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import process from 'node:process'
import createOrderHandler from './api/create-order.js'
import trackOrderHandler from './api/track-order.js'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

function trackOrderApiPlugin() {
  return {
    name: 'local-api-routes',
    configureServer(server) {
      const handlers = new Map([
        ['/api/track-order', trackOrderHandler],
        ['/api/create-order', createOrderHandler],
      ])

      for (const [path, handler] of handlers) {
        server.middlewares.use(path, async (req, res, next) => {
          try {
            const chunks = []
            for await (const chunk of req) chunks.push(chunk)
            const body = Buffer.concat(chunks).toString('utf8')
            try {
              req.body = body ? JSON.parse(body) : {}
            } catch {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Request body must be valid JSON.' }))
              return
            }

            const apiResponse = {
              setHeader: (name, value) => res.setHeader(name, value),
              status(code) {
                res.statusCode = code
                return this
              },
              json(result) {
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify(result))
                return res
              },
            }
            await handler(req, apiResponse)
          } catch (error) {
            next(error)
          }
        })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of [
    'SUPABASE_URL',
    'SUPABASE_ANON_KEY',
    'SUPABASE_SERVICE_ROLE_KEY',
    'VITE_SUPABASE_URL',
    'VITE_SUPABASE_ANON_KEY',
  ]) {
    if (!process.env[key] && env[key]) process.env[key] = env[key]
  }

  return {
    plugins: [react(), tailwindcss(), trackOrderApiPlugin()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
