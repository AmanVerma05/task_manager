const TOKEN_KEY = 'tm_token'
const USER_KEY  = 'tm_user'

export function setAuth({ token, user }) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function getUser() {
  const r = localStorage.getItem(USER_KEY)
  try { return r ? JSON.parse(r) : null } catch { return null }
}

export function isAuthed() {
  return Boolean(getToken())
}