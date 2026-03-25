import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')
const pidFile = path.join(projectRoot, '.next-dev.pid')
const nextCli = path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next')

function readPid() {
  try {
    const raw = fs.readFileSync(pidFile, 'utf8').trim()
    const n = Number(raw)
    return Number.isFinite(n) ? n : null
  } catch {
    return null
  }
}

function isRunning(pid) {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

function clearPidIfStale() {
  const pid = readPid()
  if (!pid) return
  if (!isRunning(pid)) {
    try {
      fs.unlinkSync(pidFile)
    } catch {
      // ignore
    }
  }
}

function writePid(pid) {
  fs.writeFileSync(pidFile, String(pid), 'utf8')
}

function usageAndExit() {
  console.error('Usage: node scripts/next-dev-pid.mjs <dev|dev:turbo|stop|ensure-stopped>')
  process.exit(2)
}

const mode = process.argv[2]
if (!mode) usageAndExit()

if (mode === 'ensure-stopped') {
  clearPidIfStale()
  const pid = readPid()
  if (pid && isRunning(pid)) {
    console.error(
      [
        'Refusing to run while dev server is active.',
        `Dev PID: ${pid}`,
        '',
        'Stop it first:',
        '  npm run dev:stop',
        '',
        'Why: running build while dev is running can corrupt .next on Windows/OneDrive.',
      ].join('\n'),
    )
    process.exit(1)
  }
  process.exit(0)
}

if (mode === 'stop') {
  clearPidIfStale()
  const pid = readPid()
  if (!pid) {
    console.log('No dev PID file found (already stopped).')
    process.exit(0)
  }
  if (!isRunning(pid)) {
    try {
      fs.unlinkSync(pidFile)
    } catch {
      // ignore
    }
    console.log('Dev server already stopped.')
    process.exit(0)
  }

  try {
    process.kill(pid, 'SIGTERM')
  } catch {
    // ignore
  }

  const start = Date.now()
  while (Date.now() - start < 1500) {
    if (!isRunning(pid)) break
  }
  if (isRunning(pid)) {
    try {
      process.kill(pid, 'SIGKILL')
    } catch {
      // ignore
    }
  }

  try {
    fs.unlinkSync(pidFile)
  } catch {
    // ignore
  }
  console.log('Dev server stopped.')
  process.exit(0)
}

function startDev(turbo) {
  clearPidIfStale()
  const existing = readPid()
  if (existing && isRunning(existing)) {
    console.error(
      [
        'Dev server already running.',
        `Dev PID: ${existing}`,
        '',
        'Stop it first:',
        '  npm run dev:stop',
      ].join('\n'),
    )
    process.exit(1)
  }

  if (!fs.existsSync(nextCli)) {
    console.error('Next.js CLI not found. Run npm install in att-das-dashboard.')
    process.exit(1)
  }

  const args = [nextCli, 'dev']
  if (turbo) args.push('--turbo')

  const child = spawn(process.execPath, args, {
    stdio: 'inherit',
    cwd: projectRoot,
    env: { ...process.env },
  })

  writePid(child.pid)

  const cleanup = () => {
    try {
      fs.unlinkSync(pidFile)
    } catch {
      // ignore
    }
  }

  child.on('exit', (code) => {
    cleanup()
    process.exit(code ?? 0)
  })

  process.on('SIGINT', () => {
    try {
      child.kill('SIGINT')
    } catch {
      // ignore
    }
  })
  process.on('SIGTERM', () => {
    try {
      child.kill('SIGTERM')
    } catch {
      // ignore
    }
  })
}

if (mode === 'dev') {
  startDev(false)
}

if (mode === 'dev:turbo') {
  startDev(true)
}

usageAndExit()
