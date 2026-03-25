/**
 * Remove generated caches. Fixes "Cannot find module './NNN.js'" when .next is corrupted
 * (common on Windows + OneDrive when dev and build overlap).
 */
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const paths = [
  path.join(root, '.next'),
  path.join(root, 'node_modules', '.cache'),
]

for (const p of paths) {
  try {
    fs.rmSync(p, { recursive: true, force: true })
    console.log('Removed:', path.relative(root, p))
  } catch (e) {
    console.warn('Skip:', path.relative(root, p), String(e?.message ?? e))
  }
}
