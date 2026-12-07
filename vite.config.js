import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// viteSingleFile bundles everything into dist/index.html so it opens with a double-click.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
})
