// Every call to the API goes through request(), so the token and the errors are handled in one place.

let token = null;

// Call this after sign-in with the new token, and after sign-out with null.
export function setToken(newToken) {
  token = newToken;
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
  if (token) headers.Authorization = `Bearer ${token}`;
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
