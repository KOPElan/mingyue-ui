import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createSSRApp } from 'vue'
import * as core from '@mingyue-ui/core'
import * as ui from '@mingyue-ui/vue'

const manifest = JSON.parse(readFileSync(new URL(import.meta.resolve('@mingyue-ui/ai/manifest.json')), 'utf8'))
for (const [name, value] of Object.entries(core)) {
  assert.equal(ui[name], value, 'Missing Core export ' + name)
}
const app = createSSRApp({}).use(ui.MingYueUIPlugin)
for (const { name } of manifest.components) {
  assert.ok(ui[name], name + ' missing from package exports')
  assert.equal(app.component(name), ui[name], name + ' missing from plugin')
}
console.log('Verified ' + manifest.components.length + ' packed components')
