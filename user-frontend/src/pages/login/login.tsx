import { memo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useFormik } from 'formik'
import { useToast } from '@flexmantra/ui-theme'
import Header from '../../modules/Header'
import { loginFormValidation, type LoginFormValues } from './validation/form.validation'
import useSubmitHook from '../../hooks/useSubmit.hook'
import { loginService } from './login.factory'
import type { ILoginResponse } from './interface/interface'
import gymBg from '../../assets/gym-bg.jpg'

function Login() {
  const toast = useToast()
  const navigate = useNavigate()
  const { loading, error, submit } = useSubmitHook<ILoginResponse>()

  const formik = useFormik<LoginFormValues>({
    initialValues: {
      email: '',
    },
    validationSchema: loginFormValidation,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const cleanEmail = values.email.trim()
        const response = await submit(loginService.login, cleanEmail)
        console.log('Login response:', response)

        if (response?.success) {
          toast.showToast('Email has been sent successfully', 'success')
          navigate('/verify-otp', { state: { email: cleanEmail } })
        } else {
          toast.showToast('Please check your email address', 'error')
        }
      } finally {
        setSubmitting(false)
      }
    },
  })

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
              ? `linear-gradient(180deg, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.68) 50%, rgba(0, 0, 0, 0.9) 100%), url(${gymBg})`
              : `linear-gradient(180deg, rgba(255, 255, 255, 0.86) 0%, rgba(255, 255, 255, 0.78) 50%, rgba(255, 255, 255, 0.94) 100%), url(${gymBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'saturate(0.85)',
          transform: 'scale(1.02)',
        })}
      />

      <Header />

      <Container
        maxWidth="sm"
        sx={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: 12,
        }}
      >
        <Card
          variant="outlined"
          sx={(theme) => ({
            width: '100%',
            maxWidth: 440,
            borderRadius: 3,
            bgcolor:
              theme.palette.mode === 'dark'
                ? 'rgba(9, 9, 11, 0.82)'
                : 'rgba(255, 255, 255, 0.86)',
            backdropFilter: 'blur(16px)',
            borderColor: 'divider',
            boxShadow:
              theme.palette.mode === 'dark'
                ? '0 24px 64px rgba(0, 0, 0, 0.85)'
                : '0 20px 50px rgba(0, 0, 0, 0.1)',
          })}
        >
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Stack spacing={3}>
              <Stack spacing={1}>
                <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.02em' }}>
                  Sign in to Flexmantra
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Enter your email address to access the fitness admin console.
                </Typography>
              </Stack>

              {error && <Alert severity="error">{error}</Alert>}

              <Box component="form" onSubmit={formik.handleSubmit} noValidate>
                <Stack spacing={2.5}>
                  <TextField
                    fullWidth
                    id="email"
                    name="email"
                    type="email"
                    label="Email address"
                    placeholder="you@flexmantra.com"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.email && Boolean(formik.errors.email)}
                    helperText={(formik.touched.email && formik.errors.email) || ' '}
                    autoComplete="email"
                    autoFocus
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    sx={{
                      py: 1.4,
                      fontWeight: 700,
                      textTransform: 'none',
                      borderRadius: 2,
                    }}
                    disabled={loading || formik.isSubmitting}
                  >
                    {loading || formik.isSubmitting ? 'Signing in...' : 'Continue with Email'}
                  </Button>
                </Stack>
              </Box>

              <Button
                component={Link}
                to="/"
                size="small"
                color="inherit"
                sx={{ alignSelf: 'center', textTransform: 'none', color: 'text.secondary' }}
              >
                Back to Get Started
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default memo(Login)
