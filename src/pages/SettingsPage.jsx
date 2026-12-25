import { useRef, useState } from 'react'
import { useApp } from '../context/AppContext'
import { validateSettings } from '../lib/documents'
import Modal from '../components/Modal'

export default function SettingsPage() {
  const { documents, settings, saveSettings, clearDocuments, addSamples, importDocuments } = useApp()
  const [form, setForm] = useState({
    displayName: settings.displayName,
    defaultReminderDays: String(settings.defaultReminderDays),
  })
  const [errors, setErrors] = useState({})
  const [replaceOnImport, setReplaceOnImport] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const fileRef = useRef(null)

  function onSave(event) {
    event.preventDefault()
    const result = validateSettings(form)
    setErrors(result.errors)
    if (!result.ok) return
    saveSettings(result.value)
  }

  function exportBackup() {
    const payload = {
      app: 'renewmate',
      exportedAt: new Date().toISOString(),
      settings,
      documents,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'renewmate-backup.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  function onImport(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result))
        const list = Array.isArray(data) ? data : data?.documents
        if (!Array.isArray(list)) throw new Error('This file is not a RenewMate backup.')
        importDocuments(list, { replace: replaceOnImport })
        if (data?.settings && !Array.isArray(data)) {
          const check = validateSettings({
            displayName: data.settings.displayName ?? '',
            defaultReminderDays: data.settings.defaultReminderDays ?? 30,
          })
          if (check.ok) {
            saveSettings(check.value, { silent: true })
            setForm({
              displayName: check.value.displayName,
              defaultReminderDays: String(check.value.defaultReminderDays),
            })
          }
        }
      } catch (error) {
        setErrors((current) => ({
          ...current,
          import: error.message || 'Could not read that file.',
        }))
      }
    }
    reader.onerror = () => {
      setErrors((current) => ({ ...current, import: 'Could not read that file.' }))
    }
    reader.readAsText(file)
  }

  return (
    <div className="page settings-grid">
      <form className="panel settings-card" onSubmit={onSave}>
        <h2>Preferences</h2>
        <p className="muted">The default window applies the next time you add a document. Existing reminders keep their own window.</p>
        <label className="field">
          <span>What should we call you?</span>
          <input
            value={form.displayName}
            onChange={(event) => setForm({ ...form, displayName: event.target.value })}
            maxLength={40}
            autoComplete="off"
            placeholder="Optional first name or nickname"
            aria-invalid={Boolean(errors.displayName)}
          />
          {errors.displayName && <small className="is-error">{errors.displayName}</small>}
        </label>
        <label className="field">
          <span>Default reminder window (days)</span>
          <input
            type="number"
            min="1"
            max="365"
            value={form.defaultReminderDays}
            onChange={(event) => setForm({ ...form, defaultReminderDays: event.target.value })}
            aria-invalid={Boolean(errors.defaultReminderDays)}
          />
          {errors.defaultReminderDays && <small className="is-error">{errors.defaultReminderDays}</small>}
        </label>
        <button type="submit" className="btn btn-primary">Save preferences</button>
      </form>

      <section className="panel settings-card">
        <h2>Backup</h2>
        <p className="muted">The file contains nicknames, dates, and notes already stored in this browser. It should not contain identity numbers.</p>
        <div className="stack-actions">
          <button type="button" className="btn btn-ghost" onClick={exportBackup}>Download backup</button>
          <button type="button" className="btn btn-ghost" onClick={() => fileRef.current?.click()}>Import backup</button>
          <input ref={fileRef} className="visually-hidden" type="file" accept="application/json,.json" onChange={onImport} />
        </div>
        <label className="check">
          <input
            type="checkbox"
            checked={replaceOnImport}
            onChange={(event) => setReplaceOnImport(event.target.checked)}
          />
          <span>Replace the current list on import</span>
        </label>
        {errors.import && <p className="form-summary" role="alert">{errors.import}</p>}
      </section>

      <section className="panel settings-card">
        <h2>Examples and reset</h2>
        <p className="muted">Examples use household nicknames and calculated dates. They are not real identity records.</p>
        <div className="stack-actions">
          <button type="button" className="btn btn-ghost" onClick={addSamples}>Add example reminders</button>
          <button type="button" className="btn btn-danger" onClick={() => setConfirmClear(true)}>Clear all documents</button>
        </div>
      </section>

      <section className="panel settings-card">
        <h2>Privacy</h2>
        <ul className="plain-list">
          <li>Data stays in localStorage on this device. There is no account and no server.</li>
          <li>Forms reject long numbers, CNIC patterns, and passport-number patterns.</li>
          <li>There is no upload for card scans. Put photographs only on the official renewal site.</li>
          <li>Clearing the browser site data removes RenewMate with it. Download a backup first if you want a copy.</li>
        </ul>
      </section>

      {confirmClear && (
        <Modal title="Clear every reminder?" onClose={() => setConfirmClear(false)}>
          <p className="confirm-copy">
            This deletes {documents.length} document{documents.length === 1 ? '' : 's'} from this browser. Preferences stay. Download a backup first if you still need the list.
          </p>
          <footer className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmClear(false)}>Cancel</button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                clearDocuments()
                setConfirmClear(false)
              }}
            >
              Clear all
            </button>
          </footer>
        </Modal>
      )}
    </div>
  )
}
