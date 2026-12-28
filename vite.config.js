import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  root: path.resolve(rootDir, 'src'),
  publicDir: path.resolve(rootDir, 'public'),
  plugins: [react()],
  base: '/',
  build: {
    outDir: path.resolve(rootDir, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(rootDir, 'src/index.html'),
        blog: path.resolve(rootDir, 'src/blog.html'),
      },
    },
  },
})
