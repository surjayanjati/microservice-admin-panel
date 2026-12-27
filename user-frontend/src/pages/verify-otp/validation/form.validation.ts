import * as yup from 'yup'

export const verifyOtpValidation = yup.object({
  otp: yup
    .string()
    .trim()
    .matches(/^\d{6}$/, 'Enter the 6-digit OTP code')
    .required('OTP is required'),
})

export type VerifyOtpFormValues = yup.InferType<typeof verifyOtpValidation>
