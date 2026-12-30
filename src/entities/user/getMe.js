import { request } from '../../shared/api/index.js';

// My own profile. user-service knows who I am from the token.
export const getMe = () => request('/api/users/me');
