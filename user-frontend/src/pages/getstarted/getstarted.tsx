import { memo } from 'react'
import { Link } from 'react-router-dom'
import {
  Box,
  Button,
  Chip,
  Container,
  Stack,
  SvgIcon,
  Typography,
} from '@mui/material'
import Header from '../../modules/Header'
import gymBg from '../../assets/gym-bg.jpg'

const ARROW_RIGHT_PATH = 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z'

const highlights = [
  'AI Meal & Macro Detection',
  'Workout Coaching',
  'Member & Subscription Ops',
]

function GetStarted() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'background.default',
      }}
    >
      <Box
        aria-hidden="true"
        sx={(theme) => ({
          position: 'absolute',
          inset: 0,
          backgroundImage:
            theme.palette.mode === 'dark'
              ? `linear-gradient(180deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.62) 45%, rgba(0, 0, 0, 0.88) 100%), radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255, 255, 255, 0.08), transparent 70%), url(${gymBg})`
              : `linear-gradient(180deg, rgba(255, 255, 255, 0.84) 0%, rgba(255, 255, 255, 0.76) 45%, rgba(255, 255, 255, 0.92) 100%), url(${gymBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'saturate(0.85)',
          transform: 'scale(1.02)',
        })}
      />

      <Header />

      <Container
        maxWidth="md"
        sx={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          py: 12,
        }}
      >
        <Stack spacing={3.5} sx={{ alignItems: 'center', maxWidth: 680 }}>
          <Chip
            label="FITNESS OPERATIONS CONSOLE"
            size="small"
            sx={{
              px: 1,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              bgcolor: 'action.hover',
              color: 'text.secondary',
              border: 1,
              borderColor: 'divider',
              backdropFilter: 'blur(8px)',
            }}
          />

          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2.35rem', sm: '3.25rem', md: '3.75rem' },
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Welcome to Flexmantra Admin
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: { xs: 16, sm: 18 },
              maxWidth: 540,
              lineHeight: 1.65,
            }}
          >
            Manage athletes, AI nutrition &amp; workout coaching, and real-time platform operations
            from one focused workspace.
          </Typography>

          <Button
            component={Link}
            to="/login"
            variant="contained"
            size="large"
            endIcon={
              <SvgIcon fontSize="small">
                <path d={ARROW_RIGHT_PATH} />
              </SvgIcon>
            }
            sx={{
              mt: 1,
              px: 4,
              py: 1.5,
              fontSize: 15,
              fontWeight: 700,
              borderRadius: 2.5,
              textTransform: 'none',
              boxShadow: '0 8px 30px rgba(255, 255, 255, 0.14)',
              transition: 'transform 0.18s ease, box-shadow 0.18s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 12px 36px rgba(255, 255, 255, 0.22)',
              },
            }}
          >
            Get Started
          </Button>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ pt: 2, flexWrap: 'wrap', justifyContent: 'center' }}
          >
            {highlights.map((item) => (
              <Chip
                key={item}
                label={item}
                size="small"
                variant="outlined"
                sx={{
                  borderColor: 'divider',
                  bgcolor: 'action.hover',
                  backdropFilter: 'blur(8px)',
                  color: 'text.secondary',
                  fontSize: 12,
                }}
              />
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}

export default memo(GetStarted)
