<template>
  <div class="my-split-shell">
    <slot name="left" />
    <div class="my-split-main">
      <slot />
    </div>
    <slot name="right" />
  </div>
</template>

<script setup lang="ts"></script>
