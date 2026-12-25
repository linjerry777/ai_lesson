// Uploads the finished packs (../jerry-ai-kits/dist/video-packs) to the private R2 bucket with the
// signed-in Cloudflare tool. All packs: node scripts/upload-packs.mjs   One pack: … cat-33
import { execFile } from 'node:child_process'
import { readdirSync } from 'node:fs'
import path from 'node:path'
import { promisify } from 'node:util'

const DIST = path.resolve(import.meta.dirname, '../../jerry-ai-kits/dist/video-packs')
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.zip': 'application/zip' }
// Same names as storageKey() in lib/pack-files.ts
const ascii = part => { const ext = path.extname(part); return /^[\w.-]+$/.test(part) ? part : `x${Buffer.from(part.slice(0, part.length - ext.length)).toString('hex')}${ext}` }
const only = process.argv[2]
const run = promisify(execFile)
const queue = readdirSync(DIST, { recursive: true, withFileTypes: true }).filter(entry => entry.isFile() && path.extname(entry.name) in TYPES)
  .map(entry => path.relative(DIST, path.join(entry.parentPath, entry.name)).split(path.sep))
  .filter(parts => !only || parts[0] === only || parts[0] === `${only}.zip`)
let done = 0
const failed = []
async function worker() {
  for (let parts; (parts = queue.shift());) {
    const key = ['packs', ...parts.map(ascii)].join('/')
    const args = ['--yes', 'wrangler@4.45.0', 'r2', 'object', 'put', `jerry-store-packs/${key}`, '--remote', `--file="${path.join(DIST, ...parts)}"`, `--content-type="${TYPES[path.extname(key)]}"`]
    const put = () => run('npx', args, { shell: true })
    try { await put().catch(put); done++ } catch (error) { failed.push(key, String(error.stderr ?? error).slice(-200)) }
  }
}
await Promise.all(Array.from({ length: 5 }, worker))
console.log(`uploaded ${done}`, failed.length ? failed : 'no failures')
process.exitCode = failed.length ? 1 : 0
