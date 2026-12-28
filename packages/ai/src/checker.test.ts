import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { checkDirectory, checkSource } from './index'

describe('@mingyue-ui/ai guardrail checker', () => {
  it('flags backdrop-filter on .my-modal-backdrop and allows plain scrim', () => {
    const bad = checkSource(
      'bad.css',
      `.my-modal-backdrop {\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}`,
    )
    expect(bad.some((d) => d.ruleId === 'no-backdrop-on-modal-backdrop')).toBe(true)

    const good = checkSource('good.css', `.my-modal-backdrop { background: rgba(0, 0, 0, 0.42); }`)
    expect(good).toHaveLength(0)
  })

  it('flags missing or misordered -webkit-backdrop-filter', () => {
    const missing = checkSource('a.css', `.foo { backdrop-filter: blur(10px); }`)
    expect(missing.some((d) => d.ruleId === 'webkit-backdrop-order')).toBe(true)

    const reversed = checkSource(
      'b.css',
      `.foo {\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n}`,
    )
    expect(reversed.some((d) => d.ruleId === 'webkit-backdrop-order')).toBe(true)

    const ordered = checkSource(
      'c.css',
      `.foo {\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n}`,
    )
    expect(ordered).toHaveLength(0)
  })

  it('flags .my-glass inside overflow-y-auto and nested glass, while allowing Teleport and .my-capsule', () => {
    const inScroll = checkSource(
      'List.vue',
      `<template>\n  <div class="overflow-y-auto">\n    <MyGlass pill>bad</MyGlass>\n  </div>\n</template>`,
    )
    expect(inScroll.some((d) => d.ruleId === 'no-glass-in-scroll')).toBe(true)

    const nested = checkSource(
      'Nested.vue',
      `<template>\n  <div class="my-glass">\n    <div class="my-glass">bad</div>\n  </div>\n</template>`,
    )
    expect(nested.some((d) => d.ruleId === 'no-nested-glass')).toBe(true)

    const clean = checkSource(
      'Clean.vue',
      `<template>\n  <div class="overflow-y-auto">\n    <MyCapsule>ok</MyCapsule>\n    <Teleport to="body"><MyGlass>ok</MyGlass></Teleport>\n  </div>\n</template>`,
    )
    expect(clean).toHaveLength(0)
  })

  it('warns on raw Tailwind backdrop-blur + bg-white/ and respects disable comments', () => {
    const warned = checkSource(
      'Card.vue',
      `<template><div class="backdrop-blur-md bg-white/10">x</div></template>`,
    )
    expect(warned.some((d) => d.ruleId === 'prefer-semantic-glass' && d.severity === 'warning')).toBe(true)

    const suppressed = checkSource(
      'Card.vue',
      `<template>\n  <!-- mingyue-ui-disable-next-line -->\n  <div class="backdrop-blur-md bg-white/10">x</div>\n</template>`,
    )
    expect(suppressed).toHaveLength(0)
  })

  it('ships a valid manifest.json covering every Vue component', () => {
    const raw = readFileSync(resolve('packages/ai/manifest.json'), 'utf8')
    const manifest = JSON.parse(raw) as { components: Array<{ name: string }> }
    const vueNames = readdirSync(resolve('packages/vue/src/components'))
      .filter(name => name.endsWith('.vue')).map(name => name.slice(0, -4))
    expect(manifest.components.map(c => c.name).sort()).toEqual(vueNames.sort())
    expect(manifest.components.map(c => c.name)).toEqual(expect.arrayContaining(['MyImagePreview', 'MySuggestionList', 'MyChipGroup']))
    expect(manifest.components.some((c) => c.name === 'MyNavbar')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyNavList')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyCard')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyDock')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyWindowModal')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyTooltip')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyBreadcrumb')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyCodeBlock')).toBe(true)
    expect(manifest.components.map(c => c.name)).toEqual(expect.arrayContaining(['MyDrawer', 'MyPageLayout', 'MyPreview']))
    expect(manifest.components.some((c) => c.name === 'MyFormField')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyRadioGroup')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyConfirmDialog')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyPagination')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyAvatar')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyAvatarGroup')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyEmptyState')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyDataTable')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyNotificationBell')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyIconPicker')).toBe(true)
    expect(manifest.components.some((c) => c.name === 'MyCommandPalette')).toBe(true)
  })

  it('self-checks packages/core/src and packages/vue/src with zero errors', () => {
    const diags = checkDirectory(['packages/core/src', 'packages/vue/src'])
    const errors = diags.filter((d) => d.severity === 'error')
    expect(errors).toEqual([])
  })
})
