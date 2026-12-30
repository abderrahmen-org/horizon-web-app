import { ROLES } from '../../entities/user/index.js';
import { request, setToken } from '../../shared/api/index.js';

// Something, then @, then something with a dot in it, and no spaces. user-service has the same rule.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Everything a person can type, for every role. A new form starts with this.
export const EMPTY = { role: 'student', name: '', major: '', adminRole: '', speciality: '', email: '', password: '' };

// Answers with a message for each wrong field, such as { email: '…' }, or with {} when all is well.
export function checkSignUp(values) {
  const { field, fieldLabel } = ROLES[values.role];
  const errors = {
    name: checkText(values.name, 'your full name'),
    [field]: checkText(values[field], `your ${fieldLabel.toLowerCase()}`),
    email: checkEmail(values.email.trim()),
    password: checkPassword(values.password),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}

function checkText(value, what) {
  const { length } = value.trim();
  if (length === 0) return `Enter ${what}.`;
  if (length > 100) return 'Use 100 characters at most.';
}

function checkEmail(email) {
  if (email === '') return 'Enter your email address.';
  if (email.length > 200) return 'Use 200 characters at most.';
  if (!EMAIL.test(email)) return 'Enter a valid email address, such as lina@horizon.tn.';
}

function checkPassword(password) {
  if (password === '') return 'Choose a password.';
  if (password.length < 8) return 'Use at least 8 characters.';
  if (password.length > 72) return 'Use 72 characters at most.';
}

// Creates the account, and answers with my profile. From then on, every request carries my token.
export async function signUp(values) {
  const { role, name, email, password } = values;
  const { field } = ROLES[role];
  const body = { role, name: name.trim(), [field]: values[field].trim(), email: email.trim(), password };
  const { token, user } = await request('/api/auth/register', { method: 'POST', body });
  setToken(token);
  return user;
}
