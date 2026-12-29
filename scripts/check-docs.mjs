// Enforce framework ownership of site styles, without inspecting example source strings.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { english } from '../apps/i18n/english.mjs'
import { parse } from 'vue/compiler-sfc'
import { strict as assert } from 'node:assert'

const root = 'apps/docs/src'
const styles = 'packages/core/src/styles'
const classes = new Set(readdirSync(styles)
  .filter(name => name.endsWith('.css'))
  .flatMap(name => [...readFileSync(join(styles, name), 'utf8').matchAll(/\.(my-[\w-]+)/g)].map(match => match[1])))
let count = 0
for (const path of readdirSync(root, { recursive: true })) {
  assert.doesNotMatch(path, /\.(css|less|s[ac]ss|styl)$/i, 'Use Core CSS for reusable styles')
  if (!path.endsWith('.vue')) continue
  const { descriptor, errors } = parse(readFileSync(join(root, path), 'utf8'))
  assert.deepEqual(errors, [], path)
  assert.equal(descriptor.styles.length, 0, path + ': use Core CSS')
  assert.doesNotMatch(descriptor.scriptSetup?.content ?? '', /import\s+['"].*\.css['"]/, path)
  function visit(node) {
    for (const prop of node.props ?? []) {
      if (prop.type !== 6) continue // Static attributes only. Dynamic values include palette and viewport controls.
      const where = path + ':' + prop.loc.start.line
      assert.notEqual(prop.name, 'style', where + ': static inline styles')
      if (prop.name === 'class') {
        for (const name of prop.value.content.trim().split(/\s+/)) {
          assert(classes.has(name), where + ': unknown Core class ' + name)
        }
      }
    }
    node.children?.forEach(visit)
  }
  visit(descriptor.template.ast)
  count++
}
console.log('Checked ' + count + ' Vue templates for local style overrides')

// Check all demo sources, including raw code examples and pages that are not
// yet imported. Missing translations must fail before the site is published.
const sources = ['apps/demo-html/index.html']
for (const dir of [root, 'apps/playground/src']) {
  for (const path of readdirSync(dir, { recursive: true })) {
    if (/\.(ts|vue)$/.test(path)) sources.push(join(dir, path))
  }
}
for (const path of sources) {
  const translated = english(readFileSync(path, 'utf8'), path)
  assert.doesNotMatch(translated, /\p{Script=Han}/u, path + ': missing English text')
  if (path.endsWith('.vue')) assert.deepEqual(parse(translated).errors, [], path + ' (English)')
}
console.log('Checked translations for ' + sources.length + ' documentation and demo files')
