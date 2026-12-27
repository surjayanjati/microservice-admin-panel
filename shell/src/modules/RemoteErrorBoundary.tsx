import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Box, Button, Stack, Typography } from '@mui/material'

interface Props {
  children: ReactNode
  serviceName?: string
}

interface State {
  hasError: boolean
  message: string
}

export class RemoteErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'Failed to load module',
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(
      `[RemoteErrorBoundary${this.props.serviceName ? `: ${this.props.serviceName}` : ''}]`,
      error,
      info.componentStack,
    )
  }

  handleRetry = () => {
    this.setState({ hasError: false, message: '' })
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#000000',
            color: '#ffffff',
            p: 3,
          }}
        >
          <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', maxWidth: 420 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {this.props.serviceName
                ? `${this.props.serviceName} is temporarily unavailable`
                : 'Service temporarily unavailable'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
              {this.state.message}
            </Typography>
            <Button
              variant="contained"
              onClick={this.handleRetry}
              sx={{
                bgcolor: '#ffffff',
                color: '#000000',
                fontWeight: 700,
                textTransform: 'none',
                '&:hover': { bgcolor: '#e5e7eb' },
              }}
            >
              Retry
            </Button>
          </Stack>
        </Box>
      )
    }

    return this.props.children
  }
}

export default RemoteErrorBoundary
