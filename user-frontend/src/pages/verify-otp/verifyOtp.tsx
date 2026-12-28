import { memo, useRef, type ClipboardEvent, type KeyboardEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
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
import {
  ACCESS_TOKEN_KEY,
  STATIC_ACCESS_TOKEN,
  setCredentials,
  setStorageItem,
  useAppDispatch,
} from '@flexmantra/store'
import Header from '../../modules/Header'
import useSubmitHook from '../../hooks/useSubmit.hook'
import { verifyOtpValidation, type VerifyOtpFormValues } from './validation/form.validation'
import { verifyOtpService } from './verifyOtp.factory'
import type { IVerifyOtpResponse } from './interface/interface'
import gymBg from '../../assets/gym-bg.jpg'

const OTP_LENGTH = 6

function VerifyOtp() {
  const toast = useToast()
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const email = (location.state as { email?: string } | null)?.email || 'your email'
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])
  const { loading, error, submit } = useSubmitHook<IVerifyOtpResponse>()

  const formik = useFormik<VerifyOtpFormValues>({
    initialValues: { otp: '' },
    validationSchema: verifyOtpValidation,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const response = await submit(verifyOtpService.verifyOtp, email, values.otp)
        if (response?.success) {
          const verifiedEmail = response.data?.email || email
          setStorageItem(ACCESS_TOKEN_KEY, STATIC_ACCESS_TOKEN)
          dispatch(
            setCredentials({
              user: { id: verifiedEmail, email: verifiedEmail },
              token: STATIC_ACCESS_TOKEN,
            }),
          )
          toast.showToast(response.message, 'success')
          navigate('/dashboard', { replace: true })
        } else {
          toast.showToast(response?.message || 'Invalid OTP code', 'error')
        }
      } finally {
        setSubmitting(false)
      }
    },
  })

  const digits = Array.from({ length: OTP_LENGTH }, (_, i) => formik.values.otp[i] || '')

  const updateOtpAt = (index: number, char: string) => {
    const clean = char.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[index] = clean
    void formik.setFieldValue('otp', next.join(''))
    if (clean && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)
    if (!pasted) return
    void formik.setFieldValue('otp', pasted)
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1)
    inputRefs.current[focusIdx]?.focus()
  }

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
            maxWidth: 460,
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
                  Verify your email
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Enter the 6-digit code sent to <strong>{email}</strong>.
                </Typography>
              </Stack>

              {error && <Alert severity="error">{error}</Alert>}

              <Box component="form" onSubmit={formik.handleSubmit} noValidate>
                <Stack spacing={2.5}>
                  <Stack
                    direction="row"
                    spacing={1.25}
                    sx={{ justifyContent: 'space-between' }}
                    onPaste={handlePaste}
                  >
                    {digits.map((digit, index) => (
                      <TextField
                        key={index}
                        inputRef={(el) => {
                          inputRefs.current[index] = el
                        }}
                        value={digit}
                        onChange={(e) => updateOtpAt(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onBlur={() => formik.setFieldTouched('otp', true)}
                        autoFocus={index === 0}
                        error={formik.touched.otp && Boolean(formik.errors.otp)}
                        slotProps={{
                          htmlInput: {
                            maxLength: 1,
                            inputMode: 'numeric',
                            'aria-label': `OTP digit ${index + 1}`,
                            style: {
                              textAlign: 'center',
                              fontSize: '1.25rem',
                              fontWeight: 700,
                              padding: '12px 0',
                            },
                          },
                        }}
                        sx={{ width: 52 }}
                      />
                    ))}
                  </Stack>

                  {formik.touched.otp && formik.errors.otp && (
                    <Typography variant="caption" color="error">
                      {formik.errors.otp}
                    </Typography>
                  )}

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={loading || formik.isSubmitting}
                    sx={{
                      py: 1.4,
                      fontWeight: 700,
                      textTransform: 'none',
                      borderRadius: 2,
                    }}
                  >
                    {loading || formik.isSubmitting ? 'Verifying...' : 'Verify OTP'}
                  </Button>
                </Stack>
              </Box>

              <Button
                component={Link}
                to="/login"
                size="small"
                color="inherit"
                sx={{ alignSelf: 'center', textTransform: 'none', color: 'text.secondary' }}
              >
                Back to Login
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default memo(VerifyOtp)
