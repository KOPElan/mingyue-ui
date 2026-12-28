import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Keep the framework cacheable across updates to the interactive examples.
    rollupOptions: {
      output: { manualChunks: { 'vue-runtime': ['vue'], mingyue: ['@mingyue-ui/vue', '@mingyue-ui/core'] } },
    },
  },
})
