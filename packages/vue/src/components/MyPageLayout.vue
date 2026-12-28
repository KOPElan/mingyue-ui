<template>
  <div class="my-page-layout" :data-rail="!!$slots.rail || undefined" :data-aside="!!$slots.aside || undefined">
    <aside v-if="$slots.rail" class="my-page-rail my-raised"><slot name="rail" /></aside>
    <main class="my-page-main">
      <header v-if="title || $slots.header" class="my-page-heading">
        <slot name="header">
          <slot name="breadcrumb" />
          <div class="my-row" data-gap="md">
            <h1 class="my-heading">{{ title }}</h1>
            <span v-if="subtitle" class="my-page-subtitle">{{ subtitle }}</span>
            <slot name="actions" />
          </div>
          <p v-if="description" class="my-lead">{{ description }}</p>
        </slot>
      </header>
      <slot />
    </main>
    <aside v-if="$slots.aside" class="my-page-aside"><slot name="aside" /></aside>
  </div>
</template>
<script setup lang="ts">
defineProps<{ title?: string; subtitle?: string; description?: string }>()
</script>
