import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const coreDist = resolve(rootDir, 'packages/core/dist')
const playgroundDist = resolve(rootDir, 'apps/playground/dist')
const demoSrc = resolve(rootDir, 'apps/demo-html/index.html')
const outDir = resolve(rootDir, 'apps/demo-html/dist')
const htmlOutDir = resolve(outDir, 'html')

rmSync(outDir, { recursive: true, force: true })
mkdirSync(htmlOutDir, { recursive: true })

// Root `/` serves the Vue 3 interactive Playground when built
if (existsSync(playgroundDist)) {
  cpSync(playgroundDist, outDir, { recursive: true })
}

// `/html/` preserves the self-contained zero-framework Pure HTML Demo
copyFileSync(resolve(coreDist, 'mingyue-ui.css'), resolve(htmlOutDir, 'mingyue-ui.css'))
copyFileSync(resolve(coreDist, 'index.global.js'), resolve(htmlOutDir, 'index.global.js'))
const html = readFileSync(demoSrc, 'utf8').replaceAll('../../packages/core/dist/', './')
writeFileSync(resolve(htmlOutDir, 'index.html'), html, 'utf8')

console.log('Built combined demo: Vue Playground at / and Pure HTML Demo at /html/')
