import { createTheme } from '@mui/material/styles'

export type ThemeMode = 'light' | 'dark'

export interface ChartTokens {
  primary: string
  secondary: string
  tertiary: string
  targetLine: string
}

export interface SurfaceTokens {
  showHeroImage: boolean
  canvasBg: string
  canvasPattern: string
  headerBg: string
  glass: string
  glassStrong: string
  card: string
  cardHover: string
  cardShadow: string
  cardHoverShadow: string
  avatarBg: string
  avatarText: string
  input: string
  borderSubtle: string
  borderStrong: string
  shadow: string
  sidebarShadow: string
  scrollbarThumb: string
  heroOverlay: string
  heading: string
  label: string
  value: string
  muted: string
  chart: ChartTokens
}

declare module '@mui/material/styles' {
  interface Palette {
    surface: SurfaceTokens
  }
  interface PaletteOptions {
    surface?: SurfaceTokens
  }
}

export function getTheme(mode: ThemeMode) {
  return createTheme({
    palette: {
      mode,
      ...(mode === 'dark'
        ? {
            primary: { main: '#ffffff', contrastText: '#000000' },
            background: { default: '#000000', paper: '#09090b' },
            divider: 'rgba(255, 255, 255, 0.12)',
            surface: {
              showHeroImage: true,
              canvasBg: '#000000',
              canvasPattern: 'none',
              headerBg: 'rgba(9, 9, 11, 0.65)',
              glass: 'rgba(9, 9, 11, 0.72)',
              glassStrong: 'rgba(9, 9, 11, 0.82)',
              card: 'rgba(255, 255, 255, 0.03)',
              cardHover: 'rgba(255, 255, 255, 0.07)',
              cardShadow: 'none',
              cardHoverShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
              avatarBg: 'rgba(255, 255, 255, 0.08)',
              avatarText: '#f4f4f5',
              input: 'rgba(255, 255, 255, 0.04)',
              borderSubtle: 'rgba(255, 255, 255, 0.09)',
              borderStrong: 'rgba(255, 255, 255, 0.22)',
              shadow: '0 24px 64px rgba(0, 0, 0, 0.72)',
              sidebarShadow: '4px 0 28px rgba(0, 0, 0, 0.5)',
              scrollbarThumb: 'rgba(255, 255, 255, 0.16)',
              heroOverlay:
                'radial-gradient(circle at 72% 38%, rgba(255, 255, 255, 0.06) 0%, transparent 45%), linear-gradient(135deg, rgba(0, 0, 0, 0.88) 0%, rgba(9, 9, 11, 0.72) 55%, rgba(0, 0, 0, 0.92) 100%)',
              heading: '#ffffff',
              label: '#71717a',
              value: '#f4f4f5',
              muted: '#a1a1aa',
              chart: {
                primary: '#ffffff',
                secondary: '#a1a1aa',
                tertiary: '#52525b',
                targetLine: 'rgba(255, 255, 255, 0.55)',
              },
            },
          }
        : {
            primary: { main: '#0f172a', contrastText: '#ffffff' },
            background: { default: '#f8fafc', paper: '#ffffff' },
            text: { primary: '#0f172a', secondary: '#64748b' },
            divider: '#e2e8f0',
            surface: {
              showHeroImage: false,
              canvasBg: '#f8fafc',
              canvasPattern:
                'radial-gradient(#cbd5e1 1px, transparent 1px)',
              headerBg: 'rgba(255, 255, 255, 0.88)',
              glass: '#ffffff',
              glassStrong: '#ffffff',
              card: '#ffffff',
              cardHover: '#f8fafc',
              cardShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
              cardHoverShadow: '0 6px 18px rgba(15, 23, 42, 0.07)',
              avatarBg: '#f1f5f9',
              avatarText: '#0f172a',
              input: '#f8fafc',
              borderSubtle: '#e2e8f0',
              borderStrong: '#94a3b8',
              shadow: '0 14px 40px rgba(15, 23, 42, 0.07)',
              sidebarShadow: '1px 0 0 #e2e8f0, 8px 0 24px rgba(15, 23, 42, 0.03)',
              scrollbarThumb: '#cbd5e1',
              heroOverlay: 'none',
              heading: '#020617',
              label: '#64748b',
              value: '#0f172a',
              muted: '#475569',
              chart: {
                primary: '#0f172a',
                secondary: '#64748b',
                tertiary: '#cbd5e1',
                targetLine: 'rgba(15, 23, 42, 0.45)',
              },
            },
          }),
    },
    shape: {
      borderRadius: 12,
    },
  })
}
