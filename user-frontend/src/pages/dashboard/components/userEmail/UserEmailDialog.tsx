import { memo } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import SendIcon from '@mui/icons-material/Send'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useToast } from '@flexmantra/ui-theme'
import type { IUserInfo } from '../../interface/userData.interface'

export interface UserEmailDialogProps {
  open: boolean
  onClose: () => void
  userInfo: IUserInfo
}

interface EmailFormValues {
  to: string
  cc: string
  subject: string
  body: string
}

const emailValidationSchema = Yup.object({
  to: Yup.string().email('Enter a valid email').required('Recipient is required'),
  cc: Yup.string()
    .trim()
    .test('valid-cc', 'Enter a valid CC email', (val) => {
      if (!val) return true
      return Yup.string().email().isValidSync(val)
    }),
  subject: Yup.string().trim().required('Subject is required'),
  body: Yup.string().trim().required('Message body is required'),
})

export function UserEmailDialog({ open, onClose, userInfo }: UserEmailDialogProps) {
  const { showToast } = useToast()

  const formik = useFormik<EmailFormValues>({
    enableReinitialize: true,
    initialValues: {
      to: userInfo.email || '',
      cc: '',
      subject: '',
      body: '',
    },
    validationSchema: emailValidationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 600))
        showToast(`Email sent to ${values.to}`, 'success')
        resetForm()
        onClose()
      } catch {
        showToast('Failed to send email', 'error')
      } finally {
        setSubmitting(false)
      }
    },
  })

  return (
    <Dialog
      open={open}
      onClose={formik.isSubmitting ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          elevation: 0,
          sx: (theme) => ({
            borderRadius: 3,
            bgcolor: theme.palette.surface.glassStrong,
            backdropFilter: 'blur(24px)',
            border: '1px solid',
            borderColor: theme.palette.surface.borderSubtle,
            boxShadow: theme.palette.surface.shadow,
            backgroundImage: 'none',
          }),
        },
      }}
    >
      <DialogTitle sx={{ pb: 1, pr: 6 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Send Email to {userInfo.name}
        </Typography>
        <IconButton
          size="small"
          onClick={onClose}
          disabled={formik.isSubmitting}
          aria-label="Close email dialog"
          sx={{ position: 'absolute', right: 12, top: 12 }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <Box component="form" onSubmit={formik.handleSubmit} noValidate>
        <DialogContent dividers sx={{ py: 2.25 }}>
          <Stack spacing={2}>
            <TextField
              fullWidth
              size="small"
              label="To"
              name="to"
              value={formik.values.to}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.to && formik.errors.to)}
              helperText={formik.touched.to && formik.errors.to}
              sx={(theme) => ({
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  bgcolor: theme.palette.surface.input,
                },
              })}
            />

            <TextField
              fullWidth
              size="small"
              label="CC (optional)"
              name="cc"
              value={formik.values.cc}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.cc && formik.errors.cc)}
              helperText={formik.touched.cc && formik.errors.cc}
              sx={(theme) => ({
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  bgcolor: theme.palette.surface.input,
                },
              })}
            />

            <TextField
              fullWidth
              size="small"
              label="Subject"
              name="subject"
              placeholder="Weekly nutrition & workout check-in"
              value={formik.values.subject}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.subject && formik.errors.subject)}
              helperText={formik.touched.subject && formik.errors.subject}
              sx={(theme) => ({
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  bgcolor: theme.palette.surface.input,
                },
              })}
            />

            <TextField
              fullWidth
              multiline
              rows={5}
              label="Body"
              name="body"
              placeholder="Write your message..."
              value={formik.values.body}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.body && formik.errors.body)}
              helperText={formik.touched.body && formik.errors.body}
              sx={(theme) => ({
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  bgcolor: theme.palette.surface.input,
                },
              })}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={onClose}
            disabled={formik.isSubmitting}
            color="inherit"
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={formik.isSubmitting}
            endIcon={<SendIcon sx={{ fontSize: 16 }} />}
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700, px: 2.5 }}
          >
            {formik.isSubmitting ? 'Sending...' : 'Send Email'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  )
}

export default memo(UserEmailDialog)
