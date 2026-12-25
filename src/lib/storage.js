import { buildSampleDocuments, normalizeStored } from './documents'

export const DOC_KEY = 'renewmate.documents'
export const SETTINGS_KEY = 'renewmate.settings'

export const DEFAULT_SETTINGS = {
  displayName: '',
  defaultReminderDays: 30,
}

function readSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return { ...DEFAULT_SETTINGS }
    const parsed = JSON.parse(raw)
    const name = typeof parsed?.displayName === 'string' ? parsed.displayName.slice(0, 40) : ''
    const days = Number(parsed?.defaultReminderDays)
    return {
      displayName: name,
      defaultReminderDays: Number.isInteger(days) && days >= 1 && days <= 365 ? days : 30,
    }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function loadState() {
  const settings = readSettings()
  try {
    const raw = localStorage.getItem(DOC_KEY)
    if (raw == null) {
      return { documents: buildSampleDocuments(), settings, fresh: true }
    }
    const parsed = JSON.parse(raw)
    const documents = Array.isArray(parsed) ? parsed.map(normalizeStored).filter(Boolean) : []
    return { documents, settings, fresh: false }
  } catch {
    return { documents: [], settings, fresh: false }
  }
}

export function persist(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}
