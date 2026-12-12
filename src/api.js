export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'https://backend-sece-ecom-1-llxh.onrender.com'
).replace(/\/+$/, '')

export function getAccessToken() {
  return localStorage.getItem('token')
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function apiRequest(path, { method = 'GET', body, token, headers = {} } = {}) {
  const requestHeaders = { ...headers }

  if (body !== undefined) requestHeaders['Content-Type'] = 'application/json'
  if (token) requestHeaders.Authorization = `Bearer ${token}`

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: requestHeaders,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  })
  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    const validationMessage = Array.isArray(payload.errors)
      ? payload.errors.map((error) => error.message).filter(Boolean).join(', ')
      : ''
    throw new ApiError(
      payload.msg || validationMessage || `Request failed (${response.status}).`,
      response.status,
    )
  }

  return payload
}
