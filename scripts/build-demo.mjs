import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const coreDist = resolve(rootDir, 'packages/core/dist')
const aiRoot = resolve(rootDir, 'packages/ai')
const docsDist = resolve(rootDir, 'apps/docs/dist')
const playgroundDist = resolve(rootDir, 'apps/playground/dist')
const demoSrc = resolve(rootDir, 'apps/demo-html/index.html')
const outDir = resolve(rootDir, 'apps/demo-html/dist')
const playgroundOutDir = resolve(outDir, 'playground')
const htmlOutDir = resolve(outDir, 'html')

rmSync(outDir, { recursive: true, force: true })
mkdirSync(htmlOutDir, { recursive: true })
cpSync(resolve(rootDir, 'apps/brand'), resolve(outDir, 'brand'), { recursive: true })

// Root `/` serves the official MingYue UI Docs & Component Showcase site when built
if (existsSync(docsDist)) {
  cpSync(docsDist, outDir, { recursive: true })
}

// `/playground/` preserves the interactive Vue 3 Playground
if (existsSync(playgroundDist)) {
  mkdirSync(playgroundOutDir, { recursive: true })
  cpSync(playgroundDist, playgroundOutDir, { recursive: true })
}

// Publish AI-friendly specs directly at `/llms.txt` and `/manifest.json`
copyFileSync(resolve(aiRoot, 'llms.txt'), resolve(outDir, 'llms.txt'))
copyFileSync(resolve(aiRoot, 'manifest.json'), resolve(outDir, 'manifest.json'))

// `/html/` preserves the self-contained zero-framework Pure HTML Demo
copyFileSync(resolve(coreDist, 'mingyue-ui.css'), resolve(htmlOutDir, 'mingyue-ui.css'))
copyFileSync(resolve(coreDist, 'index.global.js'), resolve(htmlOutDir, 'index.global.js'))
const { version } = JSON.parse(readFileSync(resolve(coreDist, '../package.json'), 'utf8'))
const html = readFileSync(demoSrc, 'utf8')
  .replaceAll('../../packages/core/dist/', './')
  .replace('<!-- core-version -->', ` · v${version}`)
writeFileSync(resolve(htmlOutDir, 'index.html'), html, 'utf8')

console.log('Built combined site: Docs (/), Vue Playground (/playground/), Pure HTML Demo (/html/), llms.txt & manifest.json')
