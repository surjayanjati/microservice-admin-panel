export interface IVerifyOtpResponse {
  success: boolean
  message: string
  data?: {
    email: string
    verified: boolean
  }
}
