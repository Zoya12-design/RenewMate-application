import { CATEGORIES, getCategory } from '../data/categories'
import { addDays, diffDays, formatISODate, isISODate, startOfToday } from './dates'
import { sensitiveIssue } from './privacy'

export function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `rm_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}

export function daysRemaining(document, today = startOfToday()) {
  return diffDays(today, parseExpiry(document.expiryDate))
}

function parseExpiry(value) {
  const [year, month, day] = String(value).split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function statusOf(document, today = startOfToday()) {
  const days = daysRemaining(document, today)
  if (Number.isNaN(days)) return 'expired'
  if (days < 0) return 'expired'
  if (days <= Number(document.reminderDays)) return 'expiring'
  return 'valid'
}

export function daysPhrase(days) {
  if (days === 0) return 'expires today'
  if (days === 1) return 'expires tomorrow'
  if (days > 1) return `expires in ${days} days`
  if (days === -1) return 'expired yesterday'
  return `expired ${Math.abs(days)} days ago`
}

export function statusMeta(status) {
  if (status === 'expired') return { label: 'Expired', tone: 'bad' }
  if (status === 'expiring') return { label: 'Expiring Soon', tone: 'warn' }
  return { label: 'Valid', tone: 'ok' }
}

export function validateDocument(input) {
  const errors = {}
  const label = String(input.label ?? '').trim()
  const category = String(input.category ?? '')
  const holder = String(input.holder ?? '').trim()
  const issuer = String(input.issuer ?? '').trim()
  const issueDate = String(input.issueDate ?? '').trim()
  const expiryDate = String(input.expiryDate ?? '').trim()
  const notes = String(input.notes ?? '').trim()
  const reminderRaw = String(input.reminderDays ?? '').trim()

  if (label.length < 2) errors.label = 'Enter a nickname of at least 2 characters.'
  else if (label.length > 60) errors.label = 'Keep the nickname under 60 characters.'
  else if (sensitiveIssue(label)) errors.label = sensitiveIssue(label)

  if (!getCategory(category)) errors.category = 'Choose a category.'

  if (holder.length > 40) errors.holder = 'Keep this under 40 characters.'
  else if (holder && sensitiveIssue(holder)) errors.holder = sensitiveIssue(holder)

  if (issuer.length > 80) errors.issuer = 'Keep the issuer under 80 characters.'
  else if (issuer && sensitiveIssue(issuer)) errors.issuer = sensitiveIssue(issuer)

  if (!expiryDate) errors.expiryDate = 'Enter an expiry date.'
  else if (!isISODate(expiryDate)) errors.expiryDate = 'Enter a valid expiry date.'

  if (issueDate) {
    if (!isISODate(issueDate)) errors.issueDate = 'Enter a valid issue date.'
    else if (issueDate > formatISODate(startOfToday())) errors.issueDate = 'Issue date cannot be in the future.'
    else if (isISODate(expiryDate) && issueDate > expiryDate) {
      errors.issueDate = 'Issue date must be on or before the expiry date.'
    }
  }

  if (!/^\d+$/.test(reminderRaw)) errors.reminderDays = 'Enter a whole number of days.'
  else if (Number(reminderRaw) < 1 || Number(reminderRaw) > 365) {
    errors.reminderDays = 'Use a reminder between 1 and 365 days.'
  }

  if (notes.length > 280) errors.notes = 'Keep notes under 280 characters.'
  else if (notes && sensitiveIssue(notes)) errors.notes = sensitiveIssue(notes)

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    value: {
      label,
      category,
      holder,
      issuer,
      issueDate,
      expiryDate,
      reminderDays: /^\d+$/.test(reminderRaw) ? Number(reminderRaw) : 30,
      notes,
    },
  }
}

export function normalizeStored(raw) {
  if (!raw || typeof raw !== 'object') return null
  const check = validateDocument(raw)
  if (!check.ok) return null
  const id = typeof raw.id === 'string' && raw.id.length > 0 && raw.id.length < 80 ? raw.id : createId()
  const createdAt = typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString()
  const updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : createdAt
  return { id, ...check.value, createdAt, updatedAt }
}

export function buildSampleDocuments(today = startOfToday()) {
  const on = (offset) => formatISODate(addDays(today, offset))
  const stamp = new Date().toISOString()
  const row = (fields) => ({
    id: createId(),
    holder: '',
    issuer: '',
    issueDate: '',
    notes: '',
    createdAt: stamp,
    updatedAt: stamp,
    ...fields,
  })

  return [
    row({
      label: 'Household CNIC',
      category: 'cnic',
      holder: 'Household',
      issuer: 'NADRA',
      issueDate: on(-2200),
      expiryDate: on(18),
      reminderDays: 30,
      notes: 'Renew through PakID or a NADRA centre.',
    }),
    row({
      label: 'Travel passport',
      category: 'passport',
      holder: 'Household',
      issuer: 'DGIP',
      issueDate: on(-1500),
      expiryDate: on(420),
      reminderDays: 180,
      notes: 'Inland renewal is on the online MRP portal.',
    }),
    row({
      label: 'City driving licence',
      category: 'licence',
      holder: 'Daily commute',
      issuer: 'Punjab DLIMS',
      issueDate: on(-800),
      expiryDate: on(8),
      reminderDays: 30,
      notes: 'Confirm the province on the card before applying.',
    }),
    row({
      label: 'Family car registration',
      category: 'vehicle',
      holder: 'Family vehicle',
      issuer: 'Punjab Excise',
      issueDate: on(-400),
      expiryDate: on(-6),
      reminderDays: 30,
      notes: 'Token tax is overdue. Registration number stays off this list.',
    }),
    row({
      label: 'Motor insurance',
      category: 'insurance',
      holder: 'Family vehicle',
      issuer: 'Licensed insurer',
      issueDate: on(-340),
      expiryDate: on(21),
      reminderDays: 30,
      notes: 'Renew with the insurer named on the schedule.',
    }),
    row({
      label: 'Campus card',
      category: 'student',
      holder: 'Campus',
      issuer: 'University registrar',
      issueDate: on(-200),
      expiryDate: on(150),
      reminderDays: 30,
      notes: 'Reprint rules come from the institution.',
    }),
    row({
      label: 'Degree attestation',
      category: 'certificate',
      holder: 'Studies',
      issuer: 'HEC',
      issueDate: on(-30),
      expiryDate: on(70),
      reminderDays: 90,
      notes: 'Reminder to finish attestation. No roll number stored.',
    }),
  ]
}

export function summarize(documents, today = startOfToday()) {
  const counts = { total: documents.length, valid: 0, expiring: 0, expired: 0 }
  const byCategory = Object.fromEntries(CATEGORIES.map((category) => [category.id, 0]))
  documents.forEach((document) => {
    counts[statusOf(document, today)] += 1
    if (byCategory[document.category] != null) byCategory[document.category] += 1
  })
  return { counts, byCategory }
}

export function filterDocuments(documents, { query = '', category = 'all', status = 'all', sort = 'expiry' } = {}) {
  const needle = query.trim().toLowerCase()
  const filtered = documents.filter((document) => {
    if (category !== 'all' && document.category !== category) return false
    if (status !== 'all' && statusOf(document) !== status) return false
    if (!needle) return true
    const categoryLabel = getCategory(document.category)?.label || ''
    const haystack = [document.label, document.holder, document.issuer, document.notes, categoryLabel]
      .join(' ')
      .toLowerCase()
    return haystack.includes(needle)
  })

  const sorters = {
    expiry: (a, b) => a.expiryDate.localeCompare(b.expiryDate) || a.label.localeCompare(b.label),
    expiryDesc: (a, b) => b.expiryDate.localeCompare(a.expiryDate) || a.label.localeCompare(b.label),
    name: (a, b) => a.label.localeCompare(b.label),
    days: (a, b) => daysRemaining(a) - daysRemaining(b) || a.label.localeCompare(b.label),
    category: (a, b) =>
      (getCategory(a.category)?.label || '').localeCompare(getCategory(b.category)?.label || '') ||
      a.label.localeCompare(b.label),
  }

  return [...filtered].sort(sorters[sort] || sorters.expiry)
}

export function mostUrgent(documents, today = startOfToday()) {
  return [...documents]
    .filter((document) => statusOf(document, today) !== 'valid')
    .sort((a, b) => daysRemaining(a, today) - daysRemaining(b, today))[0] || null
}

export function validateSettings(input) {
  const errors = {}
  const displayName = String(input.displayName ?? '').trim()
  const reminderRaw = String(input.defaultReminderDays ?? '').trim()

  if (displayName.length > 40) errors.displayName = 'Keep your name under 40 characters.'
  else if (displayName && sensitiveIssue(displayName)) errors.displayName = sensitiveIssue(displayName)

  if (!/^\d+$/.test(reminderRaw) || Number(reminderRaw) < 1 || Number(reminderRaw) > 365) {
    errors.defaultReminderDays = 'Use a reminder between 1 and 365 days.'
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    value: {
      displayName,
      defaultReminderDays: /^\d+$/.test(reminderRaw) ? Number(reminderRaw) : 30,
    },
  }
}
