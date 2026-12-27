import { createTheme } from '@mui/material'

export type ThemeMode = 'light' | 'dark'

export function getTheme(mode: ThemeMode) {
  return createTheme({
    palette: {
      mode,
      ...(mode === 'dark'
        ? {
            primary: { main: '#ffffff', contrastText: '#000000' },
            background: { default: '#000000', paper: '#09090b' },
            divider: 'rgba(255, 255, 255, 0.12)',
          }
        : {
            primary: { main: '#000000', contrastText: '#ffffff' },
            background: { default: '#ffffff', paper: '#f8fafc' },
            divider: 'rgba(0, 0, 0, 0.12)',
          }),
    },
    shape: {
      borderRadius: 12,
    },
  })
}
