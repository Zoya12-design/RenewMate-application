import { useState } from 'react'
import { CATEGORIES, getCategory } from '../data/categories'
import { validateDocument } from '../lib/documents'
import { useApp } from '../context/AppContext'
import Modal from './Modal'

const EMPTY = {
  label: '',
  category: 'cnic',
  holder: '',
  issuer: '',
  issueDate: '',
  expiryDate: '',
  reminderDays: '30',
  notes: '',
}

function toForm(document, fallbackReminder) {
  if (!document) return { ...EMPTY, reminderDays: String(fallbackReminder || 30) }
  return {
    label: document.label,
    category: document.category,
    holder: document.holder,
    issuer: document.issuer,
    issueDate: document.issueDate,
    expiryDate: document.expiryDate,
    reminderDays: String(document.reminderDays),
    notes: document.notes,
  }
}

export default function DocumentForm({ mode, document, onClose }) {
  const { settings, addDocument, updateDocument } = useApp()
  const [form, setForm] = useState(() => toForm(document, settings.defaultReminderDays))
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const category = getCategory(form.category)

  function update(field, value) {
    const next = { ...form, [field]: value }
    setForm(next)
    if (submitted) setErrors(validateDocument(next).errors)
  }

  function onSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    const result = validateDocument(form)
    setErrors(result.errors)
    if (!result.ok) {
      const first = Object.keys(result.errors)[0]
      document.getElementById(`field-${first}`)?.focus()
      return
    }
    if (mode === 'edit' && document) updateDocument(document.id, result.value)
    else addDocument(result.value)
    onClose()
  }

  return (
    <Modal title={mode === 'edit' ? 'Edit document' : 'Add document'} onClose={onClose} wide>
      <form className="form" onSubmit={onSubmit} noValidate>
        <p className="privacy-note">
          Use a nickname and dates only. RenewMate will not save CNIC numbers, passport numbers, or scans.
        </p>
        {submitted && Object.keys(errors).length > 0 && (
          <p className="form-summary" role="alert">Fix the highlighted fields before saving.</p>
        )}
        <div className="form-grid">
          <label className="field field-span">
            <span>Nickname</span>
            <input
              id="field-label"
              value={form.label}
              onChange={(event) => update('label', event.target.value)}
              maxLength={60}
              autoComplete="off"
              placeholder="Household CNIC"
              aria-invalid={Boolean(errors.label)}
              aria-describedby={errors.label ? 'error-label' : undefined}
            />
            {errors.label && <small id="error-label">{errors.label}</small>}
          </label>
          <label className="field">
            <span>Category</span>
            <select
              id="field-category"
              value={form.category}
              onChange={(event) => update('category', event.target.value)}
              aria-invalid={Boolean(errors.category)}
            >
              {CATEGORIES.map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
            {errors.category && <small>{errors.category}</small>}
          </label>
          <label className="field">
            <span>Holder nickname</span>
            <input
              id="field-holder"
              value={form.holder}
              onChange={(event) => update('holder', event.target.value)}
              maxLength={40}
              autoComplete="off"
              placeholder="Household"
              aria-invalid={Boolean(errors.holder)}
            />
            {errors.holder && <small>{errors.holder}</small>}
          </label>
          <label className="field field-span">
            <span>Issuing body</span>
            <input
              id="field-issuer"
              value={form.issuer}
              onChange={(event) => update('issuer', event.target.value)}
              maxLength={80}
              autoComplete="off"
              placeholder={category?.issuerHint || 'Who issued it'}
              aria-invalid={Boolean(errors.issuer)}
            />
            {errors.issuer && <small>{errors.issuer}</small>}
          </label>
          <label className="field">
            <span>Issue date</span>
            <input
              id="field-issueDate"
              type="date"
              value={form.issueDate}
              onChange={(event) => update('issueDate', event.target.value)}
              aria-invalid={Boolean(errors.issueDate)}
            />
            {errors.issueDate && <small>{errors.issueDate}</small>}
          </label>
          <label className="field">
            <span>Expiry date</span>
            <input
              id="field-expiryDate"
              type="date"
              value={form.expiryDate}
              onChange={(event) => update('expiryDate', event.target.value)}
              aria-invalid={Boolean(errors.expiryDate)}
              required
            />
            <small className={errors.expiryDate ? 'is-error' : 'hint'}>
              {errors.expiryDate || 'For items without a printed expiry, use the date you need to act.'}
            </small>
          </label>
          <label className="field">
            <span>Reminder window (days)</span>
            <input
              id="field-reminderDays"
              type="number"
              min="1"
              max="365"
              step="1"
              value={form.reminderDays}
              onChange={(event) => update('reminderDays', event.target.value)}
              aria-invalid={Boolean(errors.reminderDays)}
            />
            <small className={errors.reminderDays ? 'is-error' : 'hint'}>
              {errors.reminderDays || 'Expiring Soon begins when the remaining days fall inside this window.'}
            </small>
          </label>
          <label className="field">
            <span>Quick windows</span>
            <div className="chip-row" role="group" aria-label="Reminder presets">
              {[7, 15, 30, 60, 90, 180].map((days) => (
                <button
                  key={days}
                  type="button"
                  className={Number(form.reminderDays) === days ? 'chip is-on' : 'chip'}
                  onClick={() => update('reminderDays', String(days))}
                >
                  {days} days
                </button>
              ))}
            </div>
          </label>
          <label className="field field-span">
            <span>Notes</span>
            <textarea
              id="field-notes"
              rows={3}
              maxLength={280}
              value={form.notes}
              onChange={(event) => update('notes', event.target.value)}
              placeholder="Where to renew, or what to take. No identity numbers."
              aria-invalid={Boolean(errors.notes)}
            />
            <small className={errors.notes ? 'is-error' : 'hint'}>
              {errors.notes || `${form.notes.length}/280`}
            </small>
          </label>
        </div>
        <footer className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary">{mode === 'edit' ? 'Save changes' : 'Save document'}</button>
        </footer>
      </form>
    </Modal>
  )
}
