import * as yup from 'yup';

export const signInValidationSchema = yup.object().shape({
  matricNo: yup.string().required('Email is required'),

  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const signInDefaultValues = {
  matricNo: '',
  password: '',
};
