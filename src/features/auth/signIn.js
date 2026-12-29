import { request, setToken } from '../../shared/api/index.js';

// Answers with my profile. From then on, every request carries my token.
export async function signIn({ email, password }) {
  const body = { email: email.trim(), password };
  const { token, user } = await request('/api/auth/login', { method: 'POST', body });
  setToken(token);
  return user;
}
