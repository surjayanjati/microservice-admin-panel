import { memo } from 'react'
import { Box, Dialog, DialogContent, DialogTitle, IconButton, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

export interface ImagePreviewModalProps {
  open: boolean
  src?: string
  title?: string
  onClose: () => void
}

export function ImagePreviewModal({
  open,
  src,
  title = 'Image Preview',
  onClose,
}: ImagePreviewModalProps) {
  return (
    <Dialog
      open={open && Boolean(src)}
      onClose={onClose}
      maxWidth="md"
      fullWidth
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
            overflow: 'hidden',
          }),
        },
      }}
    >
      <DialogTitle sx={{ py: 1.5, px: 2.5, pr: 6 }}>
        <Typography variant="subtitle1" noWrap sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        <IconButton
          size="small"
          onClick={onClose}
          aria-label="Close image preview"
          sx={{ position: 'absolute', right: 12, top: 10 }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {src && (
          <Box
            component="img"
            src={src}
            alt={title}
            sx={{
              maxWidth: '100%',
              maxHeight: '72vh',
              borderRadius: 2,
              objectFit: 'contain',
              display: 'block',
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

export default memo(ImagePreviewModal)
