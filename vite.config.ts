import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

       manifest: {
        name: 'FlexNet',
        short_name: 'FlexNet',
        description: 'Discover and bookmark your favorite movies and TV series.',
        theme_color: '#10141F',
        background_color: '#10141F',
        display: 'standalone',

           icons: [
          {
            src: '/PWA1-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/PWA2-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
})
   
