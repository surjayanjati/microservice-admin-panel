import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
export default defineConfig({
  base: 'http://localhost:5001/',
  plugins: [react(),
  federation({
    name: 'userFrontend',
    filename: 'remoteEntry.js',
    exposes: {
      './App': "./src/App.tsx",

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
  }),
  {
    name: 'fix-federation-vite8-css',
    generateBundle(_opts, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type === 'chunk' && chunk.code.includes('__v__css__')) {
          chunk.code = chunk.code.replace(/`__v__css__[^`]*`/g, '[]')
        }
      }
    },
  },
  ],
  server: { port: 5001 },
  preview: { port: 5001 },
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
  build: { target: 'esnext' }
})
