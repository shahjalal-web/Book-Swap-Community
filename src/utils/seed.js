import usersSeed from '../data/sample_users.json'
import booksSeed from '../data/sample_books.json'
import requestsSeed from '../data/sample_exchange_requests.json'
import activitySeed from '../data/sample_activity.json'
import { STORAGE_KEYS, readJSON, writeJSON, removeKey } from './storage'

function cloneSeed(data) {
  return JSON.parse(JSON.stringify(data))
}

export function ensureSeeded() {
  if (readJSON(STORAGE_KEYS.seeded, false)) return

  writeJSON(STORAGE_KEYS.users, cloneSeed(usersSeed))
  writeJSON(STORAGE_KEYS.books, cloneSeed(booksSeed))
  writeJSON(STORAGE_KEYS.requests, cloneSeed(requestsSeed))
  writeJSON(STORAGE_KEYS.activity, cloneSeed(activitySeed))
  writeJSON(STORAGE_KEYS.seeded, true)
}

export function resetDemoData() {
  writeJSON(STORAGE_KEYS.users, cloneSeed(usersSeed))
  writeJSON(STORAGE_KEYS.books, cloneSeed(booksSeed))
  writeJSON(STORAGE_KEYS.requests, cloneSeed(requestsSeed))
  writeJSON(STORAGE_KEYS.activity, cloneSeed(activitySeed))
  writeJSON(STORAGE_KEYS.seeded, true)
  removeKey(STORAGE_KEYS.token)
}
