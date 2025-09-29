import isEmail from 'validator/lib/isEmail';

export const validationSchema = {
  name: {
    required: 'Name is required',
  },
  email: {
    required: 'Email is required',
    validate: (value) => isEmail(value) || 'Invalid email format',
  },
  password: {
    required: 'Password is required',
    validate: (value) =>
      value.length >= 6 || 'Password must be at least 6 characters',
  },
  confirmPassword: {
    required: 'Please confirm your password',
    validate: (value, formData) =>
      value === formData.password || 'Passwords do not match',
  },
};
