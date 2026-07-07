const PREFIX = 'bookswap:'

export const STORAGE_KEYS = {
  users: `${PREFIX}users`,
  books: `${PREFIX}books`,
  requests: `${PREFIX}requests`,
  activity: `${PREFIX}activity`,
  token: `${PREFIX}session-token`,
  seeded: `${PREFIX}seeded`,
}

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function removeKey(key) {
  localStorage.removeItem(key)
}
