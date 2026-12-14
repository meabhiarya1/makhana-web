import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base: the build works on a domain root, in a subfolder or on GitHub Pages.
export default defineConfig({ base: './', plugins: [react()] })
