/**
 * After `npm run build`, starts `next start` on a free port, checks / and /login return 200, then exits.
 * Usage: npm run test:prod
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const buildId = path.join(root, '.next', 'BUILD_ID')

if (!fs.existsSync(buildId)) {
  console.error('Run npm run build first (missing .next/BUILD_ID).')
  process.exit(1)
}

const port = Number(process.env.SMOKE_PORT || '3020')
const nextCli = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next')

const child = spawn(process.execPath, [nextCli, 'start', '-p', String(port)], {
  cwd: root,
  stdio: ['ignore', 'pipe', 'pipe'],
  shell: false,
  env: { ...process.env },
})

let out = ''
child.stdout?.on('data', (d) => {
  out += d.toString()
})
child.stderr?.on('data', (d) => {
  out += d.toString()
})

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

async function waitForReady(maxMs = 60000) {
  const start = Date.now()
  while (Date.now() - start < maxMs) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/`, { redirect: 'manual' })
      if (r.status === 200 || r.status === 307 || r.status === 308) return
    } catch {
      // not up yet
    }
    await sleep(400)
  }
  throw new Error(`Server did not respond on port ${port} within ${maxMs}ms. Log:\n${out.slice(-2000)}`)
}

async function main() {
  try {
    await waitForReady()
    const home = await fetch(`http://127.0.0.1:${port}/`)
    const login = await fetch(`http://127.0.0.1:${port}/login`)
    if (!home.ok) {
      console.error(`GET / expected 2xx, got ${home.status}`)
      process.exit(1)
    }
    if (!login.ok) {
      console.error(`GET /login expected 2xx, got ${login.status}`)
      process.exit(1)
    }
    console.log(`OK: production smoke passed (port ${port}) — / → ${home.status}, /login → ${login.status}`)
  } finally {
    child.kill('SIGTERM')
    await sleep(500)
    try {
      child.kill('SIGKILL')
    } catch {
      // ignore
    }
  }
}

main().catch((e) => {
  console.error(e)
  try {
    child.kill('SIGKILL')
  } catch {
    // ignore
  }
  process.exit(1)
})
