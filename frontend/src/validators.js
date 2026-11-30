const rules = {
  name: (v) => (v.length < 20 || v.length > 60 ? 'Name must be 20 to 60 characters' : ''),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email'),
  address: (v) => (v.length > 400 ? 'Address must be at most 400 characters' : ''),
  password: (v) =>
    v.length < 8 || v.length > 16
      ? 'Password must be 8 to 16 characters'
      : !/[A-Z]/.test(v)
      ? 'Password needs one uppercase letter'
      : !/[^A-Za-z0-9]/.test(v)
      ? 'Password needs one special character'
      : '',
};

// fields = { formFieldName: 'ruleName' }, returns { formFieldName: 'error message' }
export const validate = (values, fields) => {
  const errors = {};
  Object.entries(fields).forEach(([field, rule]) => {
    const msg = rules[rule](values[field] || '');
    if (msg) errors[field] = msg;
  });
  return errors;
};