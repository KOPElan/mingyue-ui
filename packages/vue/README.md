# @mingyue-ui/vue

Vue 3 components, composables and the `v-my-glass` directive for MingYue UI.

Import the Core and Vue styles once in your application entry point.

```ts
import '@mingyue-ui/core/css'
import '@mingyue-ui/vue/css'
```

Use named imports in Vue single-file components.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { MyForm, MyFormField, MyInputNumber, MyButton } from '@mingyue-ui/vue'

const copies = ref<number | null>(7)
const emit = defineEmits<{ save: [data: FormData] }>()
</script>

<template>
  <MyForm @submit="emit('save', $event)" @reset="copies = 7">
    <MyFormField name="copies" for-id="backup-copies" label="Copies" required v-slot="{ control }">
      <MyInputNumber v-model="copies" v-bind="control" :min="1" :max="30" />
    </MyFormField>
    <template #actions>
      <MyButton type="reset">Reset</MyButton>
      <MyButton type="submit" variant="primary">Save</MyButton>
    </template>
  </MyForm>
</template>
```

## Upgrading from 0.2.5

Version 0.3.5 requires Vue ^3.5.13 for the published TypeScript declarations and Vue 3.5 composition APIs. Upgrade Core and Vue together. Compact MyNavList includes a tooltip by default. Set :tooltip="false" if your app already provides one. MyDataTable card layout is opt-in via responsive.

Configure language once at startup. Component labels override the dictionary. Supported locales are zh-CN, zh-TW and en. Existing defaults are preserved when the plugin is omitted.

```ts
import { createMingYueLocale } from '@mingyue-ui/vue'
app.use(createMingYueLocale({
  locale: 'en',
  firstDayOfWeek: 1,
  messages: { close: 'Dismiss', total: '{n} results' },
}))
```

Apply data-my-density="comfortable" on html to include teleported content. Use "compact" in dense desktop views or "default" to restore the original scale.

## Responsive integration in 0.3.5

Upgrade Core and Vue together. Dock counts now move with their icons, notification panels stay within the screen, and dark glass has a softer pointer highlight. For remote search, bind `v-model:query` on `MyCommandPalette`, set `:filterable="false"`, and pass `loading` and grouped items. Local filtering is still the default.

- Use MyDataTable responsive="list" for compact rows below 40rem. Put the title first and set actionColumn to the actions key. Boolean responsive still renders cards.
- Give important MyToolbar actions a higher numeric priority. Reuse #icon with item in both buttons and overflow. Keep mandatory controls in #end.
- Set MyDatePicker width on the component to size the root. Native attributes target its input.
- Bind the MyFormField control slot props to MyPathInput with v-bind="control". Set for-id on the field to link the label and hint to the input, and name for native form submission.
- MyForm nativeValidation runs browser constraints before the component validator. Leave it off for inline field errors.
- Pass a ref or getter as the locale option to createMingYueLocale for live updates. Explicit labels, messages and firstDayOfWeek take precedence.

## Narrow layouts in 0.3.2

- Opt into `MySegmented responsive` inside a width-constrained parent. Below 384px, decorative icons collapse and tab padding shrinks. Icon-only tabs retain their icons. Long labels scroll horizontally.
- Use `MyAppShell compactTitle` to hide the icon and divider below 380px. Combine with `wrapCenter` for a second row of controls.
- For a single choice with descriptions use `MyRadioGroup variant="card"` with an accessible group name. The optional `icon` slot receives `option`. Row cards wrap at `--my-radio-card-min` (9rem by default).

The same density controls layout spacing in `MyNavbar`, `MyPageLayout`, `MyNavList` and `MyPreview`. To keep a live example at standard size while its toolbar follows the surrounding layout, use `<MyPreview content-density="default">`. Omit `content-density` to inherit the surrounding density.
