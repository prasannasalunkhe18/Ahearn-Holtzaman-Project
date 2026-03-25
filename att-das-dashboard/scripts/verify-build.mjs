import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const buildId = path.join(root, '.next', 'BUILD_ID')

if (!fs.existsSync(buildId)) {
  console.error(
    [
      'No production build found (.next/BUILD_ID missing).',
      'From the att-das-dashboard folder run:',
      '  npm run build',
      'Then:',
      '  npm start',
      '',
      'Do not run `npm start` from the repo root (parent folder).',
    ].join('\n'),
  )
  process.exit(1)
}
