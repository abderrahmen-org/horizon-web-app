// Every call to the API goes through request(), so the token and the errors are handled in one place.

// The browser remembers the token under this name, so a refresh keeps me signed in.
const TOKEN_KEY = 'horizon.token';

let token = readToken();
let onRefused = () => {};

// Call this after sign-in with the new token, and after sign-out with null.
export function setToken(newToken) {
  token = newToken;
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // The browser doesn't let us store anything. The token still works until the page is closed.
  }
}

export function hasToken() {
  return token !== null;
}

function readToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

// The app gives one function here. It runs when a service refuses my token, which is forgotten by then.
export function onTokenRefused(listener) {
  onRefused = listener;
}

// Its message can be shown to the person. status is 0 when Horizon didn't answer at all.
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// request('/api/users/me') or request('/api/posts', { method: 'POST', body: { text: 'Hello' } })
export async function request(path, { method = 'GET', body } = {}) {
  const headers = {};
  const sentToken = token;
  if (sentToken) headers.Authorization = `Bearer ${sentToken}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let response;
  let text;
  try {
    response = await fetch(path, { method, headers, body: JSON.stringify(body) });
    text = await response.text();
  } catch {
    throw new ApiError("Horizon can't be reached. Check your connection and try again.", 0);
  }

  const data = parseJson(text);
  // Without a token, a 401 is a wrong password. A late answer about an old token says nothing about the new one.
  if (response.status === 401 && sentToken && sentToken === token) {
    setToken(null);
    onRefused();
  }
  if (!response.ok) {
    throw new ApiError(data?.error ?? 'Something went wrong. Try again in a moment.', response.status);
  }
  return data;
}

// Some answers have no JSON: a 204 is empty, and nginx sends an HTML page when a service is down.
function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
