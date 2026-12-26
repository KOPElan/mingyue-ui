import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const coreDist = resolve(rootDir, 'packages/core/dist')
const demoSrc = resolve(rootDir, 'apps/demo-html/index.html')
const demoOut = resolve(rootDir, 'apps/demo-html/dist')

rmSync(demoOut, { recursive: true, force: true })
mkdirSync(demoOut, { recursive: true })

copyFileSync(resolve(coreDist, 'mingyue-ui.css'), resolve(demoOut, 'mingyue-ui.css'))
copyFileSync(resolve(coreDist, 'index.global.js'), resolve(demoOut, 'index.global.js'))

const html = readFileSync(demoSrc, 'utf8').replaceAll('../../packages/core/dist/', './')
writeFileSync(resolve(demoOut, 'index.html'), html, 'utf8')

console.log('Built self-contained demo at apps/demo-html/dist/')
