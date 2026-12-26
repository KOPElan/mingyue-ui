<template>
  <Teleport to="body">
    <div class="my-toast-stack" aria-live="polite">
      <div
        v-for="item in toast.items"
        :key="item.id"
        v-my-glass
        class="my-glass my-glass-popover my-toast"
        :data-tone="item.tone"
        role="status"
      >
        <span v-if="item.tone !== 'info'" class="my-toast-dot" :data-tone="item.tone" aria-hidden="true" />
        <span style="flex: 1; min-width: 0;">{{ item.message }}</span>
        <button
          type="button"
          class="my-btn"
          data-variant="ghost"
          data-size="icon-xs"
          aria-label="Dismiss"
          @click="toast.remove(item.id)"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useToast } from '../composables/useToast'
import { vMyGlass } from '../directives/vMyGlass'

const toast = useToast()
</script>
