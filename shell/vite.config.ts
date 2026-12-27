import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
export default defineConfig({
  plugins: [react(),
  federation({
    name: 'adminShell',
    remotes: {
      userFrontend: 'http://localhost:5001/assets/remoteEntry.js'
    },
    shared: [
      'react',
      'react-dom',
      'react-router-dom',
      '@mui/material',
      '@emotion/react',
      '@emotion/styled',
      '@flexmantra/ui-theme',
    ]
  })
  ],
  server: {
    port: 5000,
  },
  build: {
    target: 'esnext'
  }
})
