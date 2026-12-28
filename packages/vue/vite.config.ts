import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: (_, name) => name + '.js',
    },
    rollupOptions: {
      external: ['vue', '@mingyue-ui/core'],
      // Keep components independently removable by consumer bundlers.
      output: { preserveModules: true, preserveModulesRoot: 'src', entryFileNames: '[name].js' },
    },
    emptyOutDir: true,
    sourcemap: true,
  },
})
