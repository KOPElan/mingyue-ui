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
