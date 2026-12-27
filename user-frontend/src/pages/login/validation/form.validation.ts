import * as yup from 'yup';

export const loginFormValidation = yup.object({
  email: yup
    .string()
    .trim()
    .email('Enter a valid email address')
    .required('Email is required'),
});

export type LoginFormValues = yup.InferType<typeof loginFormValidation>;
