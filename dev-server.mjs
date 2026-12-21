// Local preview server: mirrors the Vercel deployment by serving only public/
// and routing /api/review to the same function handler.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { Readable } from 'node:stream'
import { extname, join, normalize, sep } from 'node:path'

if (existsSync('.env.development.local')) process.loadEnvFile('.env.development.local')

const { POST: reviewHandler } = await import('./api/review.js')
const PUBLIC_DIR = join(process.cwd(), 'public')
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' }
const port = Number(process.env.PORT) || 3000

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)

  if (url.pathname === '/api/review') {
    if (req.method !== 'POST') return res.writeHead(405).end()
    const controller = new AbortController()
    res.on('close', () => controller.abort())
    const request = new Request(url, { method: 'POST', headers: req.headers, body: Readable.toWeb(req), duplex: 'half', signal: controller.signal })
    const response = await reviewHandler(request)
    res.writeHead(response.status, Object.fromEntries(response.headers))
    if (response.body) Readable.fromWeb(response.body).pipe(res)
    else res.end()
    return
  }

  if (url.pathname === '/demo') return res.writeHead(307, { location: '/' }).end()

  const relative = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname).replace(/^\/+/, '')
  const file = normalize(join(PUBLIC_DIR, relative))
  if (!file.startsWith(PUBLIC_DIR + sep)) return res.writeHead(403).end()
  try {
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body)
  } catch {
    res.writeHead(404).end('Not found')
  }
}).listen(port, '0.0.0.0', () => console.log(`Redline Review dev server on http://localhost:${port}`))
