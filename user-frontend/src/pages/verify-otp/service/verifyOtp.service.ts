import type { IVerifyOtpResponse } from '../interface/interface'

export interface IVerifyOtpService {
  verifyOtp: (email: string, otp: string) => Promise<IVerifyOtpResponse>
}

export class VerifyOtpService implements IVerifyOtpService {
  verifyOtp = async (email: string, otp: string): Promise<IVerifyOtpResponse> => {
    return await new Promise<IVerifyOtpResponse>((resolve) => {
      setTimeout(() => {
        if (otp.trim() === '123456') {
          resolve({
            success: true,
            message: 'OTP verified successfully',
            data: { email, verified: true },
          })
        } else {
          resolve({
            success: false,
            message: 'Invalid OTP code. Please try 123456.',
          })
        }
      }, 600)
    })
  }
}
