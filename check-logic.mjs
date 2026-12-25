import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const docs = await server.ssrLoadModule('/src/lib/documents.js')
const privacy = await server.ssrLoadModule('/src/lib/privacy.js')
const today = new Date(2026, 11, 25)
const samples = docs.buildSampleDocuments(today)
const summary = docs.summarize(samples, today)
const expect = { total: 7, valid: 2, expiring: 4, expired: 1 }
if (JSON.stringify(summary.counts) !== JSON.stringify(expect)) {
  throw new Error(`counts ${JSON.stringify(summary.counts)}`)
}
const failures = [
  ['cnic', { label: '12345-1234567-1', category: 'cnic', expiryDate: '2027-01-01', reminderDays: '30' }],
  ['passport', { label: 'AB1234561', category: 'passport', expiryDate: '2027-01-01', reminderDays: '30' }],
  ['phone', { label: 'Card', notes: '03001234567', category: 'cnic', expiryDate: '2027-01-01', reminderDays: '30' }],
  ['bad date', { label: 'Card', category: 'cnic', expiryDate: '2026-02-31', reminderDays: '30' }],
  ['zero', { label: 'Card', category: 'cnic', expiryDate: '2027-01-01', reminderDays: '0' }],
]
for (const [name, input] of failures) {
  if (docs.validateDocument(input).ok) throw new Error(`${name} should fail`)
}
const order = docs.validateDocument({
  label: 'Card',
  category: 'cnic',
  issueDate: '2027-02-02',
  expiryDate: '2027-01-01',
  reminderDays: '30',
})
if (!order.errors.issueDate) throw new Error('issue after expiry should fail')
const good = docs.validateDocument({
  label: 'Household CNIC',
  category: 'licence',
  holder: 'Parent',
  issuer: 'NADRA',
  expiryDate: '2026-12-25',
  reminderDays: '1',
  notes: 'renewed in 2024',
})
if (!good.ok) throw new Error(`good form rejected ${JSON.stringify(good.errors)}`)
if (privacy.sensitiveIssue('Household CNIC')) throw new Error('false positive')
const vehicle = samples.find((item) => item.category === 'vehicle')
if (docs.statusOf(vehicle, today) !== 'expired' || docs.daysRemaining(vehicle, today) !== -6) {
  throw new Error('vehicle status')
}
const sameDay = samples.find((item) => item.category === 'licence')
if (docs.daysRemaining(sameDay, today) !== 8 || docs.statusOf(sameDay, today) !== 'expiring') {
  throw new Error('licence window')
}
const searched = docs.filterDocuments(samples, { query: 'car', category: 'all', status: 'expired', sort: 'name' })
if (searched.length !== 1 || searched[0].category !== 'vehicle') throw new Error('filter failed')
await server.close()
console.log('logic ok')
