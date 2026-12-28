import assert from 'node:assert/strict'
import { build } from 'vite'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

// Extract exactly what npm would ship, outside the monorepo's workspace links.
// Default to the workspace peer for offline runs. --minimum verifies the published lower bound.
const dir = mkdtempSync(join(tmpdir(), 'mingyue-types-'))
try {
  for (const pkg of ['ai', 'core', 'vue']) {
    const [archive] = JSON.parse(execFileSync('npm', [
      'pack', '--workspace', '@mingyue-ui/' + pkg, '--ignore-scripts',
      '--json', '--pack-destination', dir,
    ], { encoding: 'utf8' }))
    const target = join(dir, 'node_modules', archive.name)
    mkdirSync(target, { recursive: true })
    execFileSync('tar', ['-xzf', join(dir, archive.filename), '--strip-components=1', '-C', target])
  }
  let peer = resolve('node_modules/vue')
  if (process.argv.includes('--minimum')) {
    const { peerDependencies } = JSON.parse(readFileSync(join(dir, 'node_modules/@mingyue-ui/vue/package.json'), 'utf8'))
    const minimum = peerDependencies.vue.replace(/^\^/, '')
    const prefix = join(dir, 'peer')
    mkdirSync(prefix)
    execFileSync('npm', ['install', '--prefix', prefix, '--no-audit', '--no-fund', '--ignore-scripts',
      '--no-save', 'vue@' + minimum], { stdio: 'inherit' })
    peer = join(prefix, 'node_modules/vue')
  }
  console.log('Vue', JSON.parse(readFileSync(join(peer, 'package.json'), 'utf8')).version)
  symlinkSync(peer, join(dir, 'node_modules/vue'), 'junction')
  copyFileSync('scripts/consumer-runtime.mjs', join(dir, 'consumer-runtime.mjs'))
  execFileSync(process.execPath, ['consumer-runtime.mjs'], { cwd: dir, stdio: 'inherit' })

  const entry = join(dir, 'button.mjs')
  writeFileSync(entry, "export { MyButton } from '@mingyue-ui/vue'")
  const result = await build({
    root: dir, configFile: false, logLevel: 'error',
    build: {
      write: false,
      lib: { entry, formats: ['es'], fileName: 'button' },
      rollupOptions: { external: ['vue', '@mingyue-ui/core'] },
    },
  })
  const code = [result].flat().flatMap(r => r.output).map(chunk => chunk.code).join('')
  assert.match(code, /my-btn/)
  assert.doesNotMatch(code, /my-upload-zone|my-date-picker|my-window-shell/)
  console.log('Button-only bundle:', Buffer.byteLength(code), 'bytes excluding Vue and Core')

  copyFileSync('scripts/consumer.mts', join(dir, 'consumer.mts'))
  for (const [module, resolution] of [['NodeNext', 'NodeNext'], ['ESNext', 'Bundler']]) {
    console.log('Checking packed declarations with ' + resolution)
    execFileSync(process.execPath, [
      resolve('node_modules/typescript/bin/tsc'), '--strict', '--noEmit',
      '--target', 'ES2022', '--module', module, '--moduleResolution', resolution,
      '--noUncheckedSideEffectImports', 'consumer.mts',
    ], { cwd: dir, stdio: 'inherit' })
  }
} finally {
  rmSync(dir, { recursive: true, force: true })
}
