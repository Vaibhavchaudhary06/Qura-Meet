import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), VitePWA({ registerType: 'autoUpdate', manifest: { /* … */ } })],
  server: {
    https: false,
    host: true,
    port: 5173,
    proxy: {
      '/socket.io': {
        target: 'http://localhost:5174', // 👈 signaling server
        ws: true,
        changeOrigin: true,
      },
    },
  },
  appType: 'spa',
})
