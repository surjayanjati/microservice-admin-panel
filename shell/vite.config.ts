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
      '@flexmantra/store',
      'react-redux',
      '@reduxjs/toolkit',
    ]
  })
  ],
  server: {
    port: 5000,
  },
  resolve: {
    dedupe: [
      'react',
      'react-dom',
      'react-router-dom',
      '@mui/material',
      '@emotion/react',
      '@emotion/styled',
      'react-redux',
      '@reduxjs/toolkit',
    ],
  },
  build: {
    target: 'esnext'
  }
})
