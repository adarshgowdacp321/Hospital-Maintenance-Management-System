import jwtDecode from 'jwt-decode'

const TOKEN_KEY = 'hms_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export function getTokenPayload() {
  const token = getToken()
  if (!token) return null
  try {
    return jwtDecode<{ sub?: string; role?: string; exp?: number }>(token)
  } catch {
    return null
  }
}

export function getUserRole() {
  return getTokenPayload()?.role || 'staff'
}

export function getUserId() {
  return getTokenPayload()?.sub || null
}

export function isAuthenticated() {
  const token = getToken()
  if (!token) return false
  try {
    const decoded = jwtDecode<{ exp: number }>(token)
    return decoded.exp * 1000 > Date.now()
  } catch {
    return false
  }
}
