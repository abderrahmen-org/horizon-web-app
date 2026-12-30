import { request, setToken } from '../../shared/api/index.js';

// Ends the token in user-service first, and only then forgets it here.
// If that fails, I am still signed in: otherwise the token would keep working for up to a day.
// When the token had already ended, request() has forgotten it, and the app shows the sign-in page.
export async function signOut() {
  await request('/api/auth/logout', { method: 'POST' });
  setToken(null);
}
