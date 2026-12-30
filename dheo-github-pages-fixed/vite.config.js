import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // './' membuat website tetap jalan walau dipasang di subfolder (mis. GitHub Pages).
  base: '/personal-web-yohanes-dheo/',
  plugins: [react(), tailwindcss()],
  build: {
    // Data materi bahasa Jepang memang besar, jadi batas peringatan dinaikkan.
    chunkSizeWarningLimit: 700,
  },
})
