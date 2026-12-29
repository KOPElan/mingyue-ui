import { defineConfig } from 'vite'
import { englishDocs } from '../i18n/english.mjs'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: './',
  plugins: [englishDocs(), vue()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: { input: ['index.html', 'en/index.html'] },
  },
})
