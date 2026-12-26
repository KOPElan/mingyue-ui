import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'MingYueUI',
      formats: ['es', 'iife'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.global.js'),
      cssFileName: 'mingyue-ui',
    },
    emptyOutDir: true,
    sourcemap: true,
  },
})
