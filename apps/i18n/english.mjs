import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { normalizePath } from 'vite'

const catalog = JSON.parse(readFileSync(new URL('en.json', import.meta.url), 'utf8'))

// Use complete text runs, never substring/word replacements. The same units occur
// in Vue templates, their raw code samples, API records and the standalone demo.
export function english(source, file) {
  return source.replace(/[^"'`<>{}$\n\\]+/gu, (run) => {
    if (!/[\p{Script=Han}，。！？：（）；、」「]/u.test(run)) return run
    const key = run.trim()
    const value = catalog[key]
    if (typeof value !== 'string' || !value.trim()) throw new Error(`Missing English text in ${file}: ${key}`)
    // Text must not introduce markup or break out of a source literal.
    if (/[\p{Script=Han}"'`<>{}$\n\\]/u.test(value)) throw new Error(`Unsafe English literal: ${key}`)
    return run.replace(key, () => value)
  })
}

// The English HTML entry imports main.ts?en. Keep that variant on relative
// source imports only. Both entries share the Vue runtime, packages and assets.
export function englishDocs() {
  let src
  return {
    name: 'mingyue-english-docs',
    enforce: 'pre',
    configResolved(config) { src = normalizePath(resolve(config.root, 'src')) + '/' },
    async resolveId(source, importer) {
      if (!importer || !source.startsWith('.')) return
      if (!importer.endsWith('/main.ts?en') && !/\.en\.(vue|ts)(\?|$)/.test(importer)) return
      const resolved = await this.resolve(source, importer, { skipSelf: true })
      if (!resolved?.id.startsWith(src) || !/\.(?:ts|vue)(?:\?raw)?$/.test(resolved.id)) return
      // Vue caches SFC descriptors by filename, independent of the query.
      return resolved.id.replace(/\.(ts|vue)(\?raw)?$/, '.en.$1$2')
    },
    load(id) {
      if (!id.startsWith(src) || !/\.en\.(ts|vue)(\?raw)?$/.test(id)) return
      const file = normalizePath(resolve(id.replace(/\.en\.(ts|vue)(\?raw)?$/, '.$1')))
      if (!file.startsWith(src)) return
      this.addWatchFile(file)
      const translated = english(readFileSync(file, 'utf8'), file)
      return id.endsWith('?raw') ? 'export default ' + JSON.stringify(translated) : translated
    },
  }
}
