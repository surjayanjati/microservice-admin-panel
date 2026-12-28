import { memo } from 'react'
import {
  AppBar,
  Box,
  IconButton,
  Stack,
  SvgIcon,
  Toolbar,
  Typography,
} from '@mui/material'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import { useThemeHook } from '@flexmantra/ui-theme'
import HeaderMenu from './HeaderMenu'

const FITNESS_ICON_PATH =
  'M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z'

export interface HeaderProps {
  frosted?: boolean
}

export function Header({ frosted = false }: HeaderProps) {
  const { mode, toggle } = useThemeHook()

  return (
    <AppBar
      position="fixed"
      color="transparent"
      elevation={0}
      sx={(theme) => ({
        backgroundColor: frosted ? theme.palette.surface.headerBg : 'transparent',
        backdropFilter: frosted ? 'blur(16px)' : 'none',
        borderBottom: frosted ? '1px solid' : 'none',
        borderColor: frosted ? theme.palette.surface.borderSubtle : 'transparent',
        backgroundImage: 'none',
        boxShadow: 'none',
      })}
    >
      <Toolbar sx={{ px: { xs: 2.5, sm: 3.5 }, justifyContent: 'space-between' }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Box
            sx={(theme) => ({
              width: 34,
              height: 34,
              borderRadius: 2,
              display: 'grid',
              placeItems: 'center',
              bgcolor: theme.palette.surface.card,
              border: '1px solid',
              borderColor: theme.palette.surface.borderSubtle,
              boxShadow: theme.palette.surface.cardShadow,
              backdropFilter: 'blur(8px)',
            })}
          >
            <SvgIcon color="primary" fontSize="small">
              <path d={FITNESS_ICON_PATH} />
            </SvgIcon>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
            Flexmantra
          </Typography>
        </Stack>

        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
          <IconButton color="inherit" onClick={toggle} aria-label="Toggle theme">
            {mode === 'dark' ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
          </IconButton>
          <HeaderMenu />
        </Stack>
      </Toolbar>
    </AppBar>
  )
}

export default memo(Header)
