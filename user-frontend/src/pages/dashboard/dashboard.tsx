import { memo, useState } from 'react'
import { Box, Divider, Toolbar } from '@mui/material'
import { useAppSelector } from '@flexmantra/store'
import Header from '../../modules/Header'
import UserSearchBar from '../../modules/UserSearchBar'
import UserSidebar from '../../modules/UserSiderbar'
import {
  selectUserDataLoading,
  selectUserInfo,
} from '../../store/slices/userData.slice'
import UserChatPanel from './components/userChat/UserChatPanel'
import UserDataSection from './components/userData/UserDataSection'
import gymBg from '../../assets/gym-bg.jpg'

function Dashboard() {
  const [chatOpen, setChatOpen] = useState(false)
  const userInfo = useAppSelector(selectUserInfo)
  const loading = useAppSelector(selectUserDataLoading)
  const showChat = Boolean(!loading && userInfo && chatOpen)
  return (
    <Box
      sx={(theme) => ({
        height: { lg: '100vh' },
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: { lg: 'hidden' },
        bgcolor: theme.palette.surface.canvasBg,
      })}
    >
      {/* Full-bleed Ambient Background (dark mode) or Architectural Dot Canvas (light mode) */}
      <Box
        aria-hidden="true"
        sx={(theme) => ({
          position: 'fixed',
          inset: 0,
          backgroundImage: theme.palette.surface.showHeroImage
            ? `${theme.palette.surface.heroOverlay}, url(${gymBg})`
            : theme.palette.surface.canvasPattern,
          backgroundSize: theme.palette.surface.showHeroImage ? 'cover' : '22px 22px',
          backgroundPosition: 'center',
          filter: theme.palette.surface.showHeroImage ? 'saturate(0.85)' : 'none',
          transform: theme.palette.surface.showHeroImage ? 'scale(1.02)' : 'none',
          pointerEvents: 'none',
        })}
      />

      <Header frosted />
      <Toolbar sx={{ position: 'relative', zIndex: 1 }} />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
        }}
      >
        {/* Left Sidebar: Frosted Glass + Crisp Right Divider */}
        <Box
          component="aside"
          sx={(theme) => ({
            width: { xs: '100%', lg: 340 },
            flexShrink: 0,
            minHeight: { xs: 360, lg: 0 },
            borderRight: { lg: '1px solid' },
            borderBottom: { xs: '1px solid', lg: 'none' },
            borderColor: theme.palette.surface.borderSubtle,
            boxShadow: { lg: theme.palette.surface.sidebarShadow },
            bgcolor: theme.palette.surface.glass,
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
          })}
        >
          <UserSearchBar />
          <Divider
            sx={(theme) => ({
              borderColor: theme.palette.surface.borderSubtle,
            })}
          />
          <UserSidebar />
        </Box>

        {/* Middle Section: User Details, Targets & Meals */}
        <UserDataSection
          chatOpen={chatOpen}
          onToggleChat={() => setChatOpen((prev) => !prev)}
        />

        {/* Far Right Section: Chat Card (shown only when user is loaded & chat toggled open) */}
        {showChat && <UserChatPanel />}
      </Box>
    </Box>
  )
}

export default memo(Dashboard)
