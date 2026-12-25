import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { buildSampleDocuments, createId, normalizeStored } from '../lib/documents'
import { DOC_KEY, SETTINGS_KEY, loadState, persist } from '../lib/storage'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const initial = useState(() => loadState())[0]
  const [documents, setDocuments] = useState(initial.documents)
  const [settings, setSettings] = useState(initial.settings)
  const [toast, setToast] = useState(null)
  const [storageWarning, setStorageWarning] = useState('')

  const notify = useCallback((message) => {
    setToast({ id: createId(), message })
  }, [])

  useEffect(() => {
    try {
      persist(DOC_KEY, documents)
      setStorageWarning('')
    } catch {
      setStorageWarning('This browser blocked local saving. Changes last until you refresh.')
    }
  }, [documents])

  useEffect(() => {
    try {
      persist(SETTINGS_KEY, settings)
    } catch {
      setStorageWarning('This browser blocked local saving. Changes last until you refresh.')
    }
  }, [settings])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  const addDocument = useCallback((value) => {
    const now = new Date().toISOString()
    const document = { id: createId(), ...value, createdAt: now, updatedAt: now }
    setDocuments((current) => [document, ...current])
    notify('Document added.')
    return document
  }, [notify])

  const updateDocument = useCallback((id, value) => {
    setDocuments((current) =>
      current.map((document) =>
        document.id === id ? { ...document, ...value, updatedAt: new Date().toISOString() } : document,
      ),
    )
    notify('Document updated.')
  }, [notify])

  const removeDocument = useCallback((id) => {
    setDocuments((current) => current.filter((document) => document.id !== id))
    notify('Document deleted.')
  }, [notify])

  const clearDocuments = useCallback(() => {
    setDocuments([])
    notify('All reminders were removed from this browser.')
  }, [notify])

  const addSamples = useCallback(() => {
    setDocuments((current) => [...buildSampleDocuments(), ...current])
    notify('Example reminders added.')
  }, [notify])

  const importDocuments = useCallback((list, { replace }) => {
    const valid = []
    let skipped = 0
    list.slice(0, 500).forEach((item) => {
      const document = normalizeStored(item)
      if (document) valid.push(document)
      else skipped += 1
    })
    if (list.length > 500) skipped += list.length - 500
    setDocuments((current) => {
      const map = new Map(replace ? [] : current.map((document) => [document.id, document]))
      valid.forEach((document) => map.set(document.id, document))
      return [...map.values()]
    })
    notify(
      skipped
        ? `Imported ${valid.length}. Skipped ${skipped} that failed the privacy check or were incomplete.`
        : `Imported ${valid.length} document${valid.length === 1 ? '' : 's'}.`,
    )
    return { added: valid.length, skipped }
  }, [notify])

  const saveSettings = useCallback((value, options = {}) => {
    setSettings(value)
    if (!options.silent) notify('Preferences saved.')
  }, [notify])

  const value = useMemo(
    () => ({
      documents,
      settings,
      toast,
      storageWarning,
      addDocument,
      updateDocument,
      removeDocument,
      clearDocuments,
      addSamples,
      importDocuments,
      saveSettings,
    }),
    [
      documents,
      settings,
      toast,
      storageWarning,
      addDocument,
      updateDocument,
      removeDocument,
      clearDocuments,
      addSamples,
      importDocuments,
      saveSettings,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
