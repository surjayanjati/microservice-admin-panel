import { memo, useState, type MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { logout, useAppDispatch } from '@flexmantra/store'
import {
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
} from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import LogoutIcon from '@mui/icons-material/Logout'

export function HeaderMenu() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const open = Boolean(anchorEl)

  const handleOpen = (e: MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    handleClose()
    dispatch(logout())
    navigate('/', { replace: true })
  }

  return (
    <>
      <IconButton
        color="inherit"
        onClick={handleOpen}
        aria-label="Open menu"
        aria-controls={open ? 'header-floating-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
      >
        <MoreVertIcon fontSize="small" />
      </IconButton>

      <Menu
        id="header-floating-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            elevation: 0,
            sx: (theme) => ({
              mt: 1,
              minWidth: 168,
              borderRadius: 2.5,
              border: '1px solid',
              borderColor: theme.palette.surface.borderSubtle,
              bgcolor: theme.palette.surface.glassStrong,
              boxShadow: theme.palette.surface.shadow,
              backdropFilter: 'blur(16px)',
              backgroundImage: 'none',
            }),
          },
        }}
      >
        <MenuItem onClick={handleLogout} sx={{ borderRadius: 1.5, mx: 0.75, my: 0.25 }}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </MenuItem>
      </Menu>
    </>
  )
}

export default memo(HeaderMenu)
