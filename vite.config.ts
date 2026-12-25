import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },

  plugins: [
    react(),
    tailwindcss(),
  ],

  server: {
    proxy: {
      '/api': {
        target: 'https://data.doa.gov.lk',
        changeOrigin: true,
        secure: true,

        rewrite: (path) =>
          path.replace(/^\/api/, '/cropix/api/v1'),
      },
    },
  },
})