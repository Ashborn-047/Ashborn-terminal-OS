import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// Determine base path based on deployment target
const base = process.env.VITE_DEPLOY_TARGET === 'github-pages'
  ? '/drifter-terminal-v1/'
  : '/'

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
    },
  },
})
