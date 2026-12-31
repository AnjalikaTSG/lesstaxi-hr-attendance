// Same rules as the server, for quick feedback. The server still checks everything.
const RULES = {
  employeeId: [/^EMP\d{3,6}$/i, 'Use EMP followed by 3 to 6 digits'],
  fullName: [/^[\p{L}\p{M} .'-]{3,100}$/u, 'Enter at least 3 letters, without numbers'],
  email: [/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, 'Enter a valid email'],
  phone: [/^(\+94|0)\d{9}$/, 'Use 0XXXXXXXXX or +94XXXXXXXXX'],
  nic: [/^(\d{9}[VX]|\d{12})$/i, 'Use 9 digits + V or X, or 12 digits'],
  department: [/.+/, 'Select a department'],
  designation: [/.+/, 'Select a designation'],
};

const collect = (checks) => Object.fromEntries(Object.entries(checks).filter(([, message]) => message));

export const validateEmployee = (values) =>
  collect(Object.fromEntries(
    Object.entries(RULES).map(([name, [pattern, message]]) => [name, pattern.test(values[name].trim()) ? '' : message]),
  ));

export const validateLogin = ({ email, password }) =>
  collect({
    email: RULES.email[0].test(email.trim()) ? '' : RULES.email[1],
    password: password ? '' : 'Password is required',
  });

export const validatePasswordChange = ({ currentPassword, newPassword, confirmPassword }) =>
  collect({
    currentPassword: currentPassword ? '' : 'Current password is required',
    newPassword: /^(?=.*[A-Za-z])(?=.*\d).{8,72}$/.test(newPassword) ? '' : 'Use 8+ characters with letters and numbers',
    confirmPassword: newPassword === confirmPassword ? '' : 'Passwords do not match',
  });
