import { useCallback, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import DocumentForm from './DocumentForm'
import Modal from './Modal'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  const { toast, storageWarning, removeDocument } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  const [editor, setEditor] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)

  const openCreate = useCallback(() => setEditor({ mode: 'create' }), [])
  const openEdit = useCallback((document) => setEditor({ mode: 'edit', document }), [])
  const askDelete = useCallback((document) => setPendingDelete(document), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#content">Skip to content</a>
      <Sidebar open={menuOpen} onNavigate={closeMenu} />
      {menuOpen && (
        <button type="button" className="backdrop" aria-label="Close menu" onClick={closeMenu} />
      )}
      <div className="workspace">
        <Topbar onMenu={() => setMenuOpen(true)} onAdd={openCreate} />
        {storageWarning && <p className="banner banner-warn" role="status">{storageWarning}</p>}
        <main id="content" className="content">
          <Outlet context={{ openCreate, openEdit, askDelete }} />
        </main>
      </div>
      {editor && (
        <DocumentForm
          key={editor.document?.id || 'create'}
          mode={editor.mode}
          document={editor.document}
          onClose={() => setEditor(null)}
        />
      )}
      {pendingDelete && (
        <Modal title="Delete this reminder?" onClose={() => setPendingDelete(null)}>
          <p className="confirm-copy">
            <strong>{pendingDelete.label}</strong> will be removed from this browser. This does not cancel a renewal with any authority.
          </p>
          <footer className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setPendingDelete(null)}>Keep it</button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                removeDocument(pendingDelete.id)
                setPendingDelete(null)
              }}
            >
              Delete
            </button>
          </footer>
        </Modal>
      )}
      {toast && (
        <div className="toast" role="status">{toast.message}</div>
      )}
    </div>
  )
}
