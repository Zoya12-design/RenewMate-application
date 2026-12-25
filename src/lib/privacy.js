const CNIC = /\d{5}[-\s]?\d{7}[-\s]?\d/
const PASSPORT = /\b[A-Za-z]{2}\d{7}\b/
const LONG_NUMBER = /\d{8,}/

export const PRIVACY_MESSAGE =
  'Remove identity or account numbers. Store a nickname and dates only.'

export function sensitiveIssue(text) {
  const value = String(text ?? '')
  if (CNIC.test(value) || PASSPORT.test(value) || LONG_NUMBER.test(value)) {
    return PRIVACY_MESSAGE
  }
  return null
}
