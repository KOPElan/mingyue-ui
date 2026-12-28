import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

// Extract exactly what npm would ship, outside the monorepo's workspace links.
// Reuse the installed Vue peer so this test can run offline.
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
  symlinkSync(resolve('node_modules/vue'), join(dir, 'node_modules/vue'), 'junction')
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
