import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const testWorkerRoot = fileURLToPath(new URL('../', import.meta.resolve('@lvce-editor/test-worker')))
process.argv.push('--link', join(root, 'packages', 'drag-and-drop-worker'), '--link', testWorkerRoot)

await import('@lvce-editor/server/bin/server.js')
