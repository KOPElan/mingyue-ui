import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import ts from 'typescript'

// Run after tsc/vue-tsc. Vite bundles the JS, but declarations still refer to
// sibling files, including generated import() types and *.vue.d.ts components.
for (const name of readdirSync('dist', { recursive: true })) {
  if (!name.endsWith('.d.ts')) continue
  const path = join('dist', name)
  const source = readFileSync(path, 'utf8')
  // Core's stylesheet is extracted into the separate @mingyue-ui/core/css export.
  let output = source.replace(/^import ['"]\.\/styles\/index\.css['"];\r?\n/m, '')
  const { importedFiles } = ts.preProcessFile(output)
  for (const { fileName, end } of importedFiles.reverse()) {
    if (!fileName.startsWith('./') && !fileName.startsWith('../')) continue
    if (!existsSync(resolve(dirname(path), fileName + '.d.ts'))) continue
    // NodeNext resolves e.g. MyButton.vue.js to MyButton.vue.d.ts.
    const offset = end + 1
    output = output.slice(0, offset) + '.js' + output.slice(offset)
  }
  if (output !== source) writeFileSync(path, output)
}
