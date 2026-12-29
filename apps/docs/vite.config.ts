import { defineConfig } from 'vite'
import { englishDocs } from '../i18n/english.mjs'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: './',
  plugins: [englishDocs(), vue()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Keep the framework cacheable across updates to the interactive examples.
    rollupOptions: {
      input: ['index.html', 'en/index.html'],
      output: { manualChunks: { 'vue-runtime': ['vue'], mingyue: ['@mingyue-ui/vue', '@mingyue-ui/core'] } },
    },
  },
})
