import { useMemo } from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router-dom'
import { CATEGORIES, getCategory } from '../data/categories'
import { useApp } from '../context/AppContext'
import { daysPhrase, daysRemaining, filterDocuments, statusOf } from '../lib/documents'
import { formatDisplayDate } from '../lib/dates'
import Icon from '../components/Icon'
import StatusBadge from '../components/StatusBadge'

const SORTS = [
  { id: 'expiry', label: 'Soonest expiry' },
  { id: 'expiryDesc', label: 'Latest expiry' },
  { id: 'days', label: 'Days remaining' },
  { id: 'name', label: 'Name' },
  { id: 'category', label: 'Category' },
]

export default function DocumentsPage() {
  const { documents } = useApp()
  const { openCreate, openEdit, askDelete } = useOutletContext()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const category = params.get('category') || 'all'
  const status = params.get('status') || 'all'
  const sort = params.get('sort') || 'expiry'

  const visible = useMemo(
    () => filterDocuments(documents, { query, category, status, sort }),
    [documents, query, category, status, sort],
  )

  function setParam(key, value) {
    const next = new URLSearchParams(params)
    if (!value || value === 'all' || (key === 'sort' && value === 'expiry') || (key === 'q' && value === '')) {
      next.delete(key)
    } else next.set(key, value)
    setParams(next, { replace: true })
  }

  const filtersActive = Boolean(query || category !== 'all' || status !== 'all' || sort !== 'expiry')

  return (
    <div className="page">
      <div className="toolbar">
        <label className="search">
          <Icon name="search" size={18} />
          <input
            type="search"
            value={query}
            onChange={(event) => setParam('q', event.target.value)}
            placeholder="Search nicknames, issuers, notes"
            aria-label="Search documents"
          />
        </label>
        <select aria-label="Filter by category" value={category} onChange={(event) => setParam('category', event.target.value)}>
          <option value="all">All categories</option>
          {CATEGORIES.map((item) => (
            <option key={item.id} value={item.id}>{item.label}</option>
          ))}
        </select>
        <select aria-label="Filter by status" value={status} onChange={(event) => setParam('status', event.target.value)}>
          <option value="all">All statuses</option>
          <option value="valid">Valid</option>
          <option value="expiring">Expiring Soon</option>
          <option value="expired">Expired</option>
        </select>
        <select aria-label="Sort documents" value={sort} onChange={(event) => setParam('sort', event.target.value)}>
          {SORTS.map((item) => (
            <option key={item.id} value={item.id}>{item.label}</option>
          ))}
        </select>
        {filtersActive && (
          <button type="button" className="btn btn-ghost" onClick={() => setParams({}, { replace: true })}>
            Clear filters
          </button>
        )}
      </div>
      <p className="result-count">
        {visible.length} of {documents.length} document{documents.length === 1 ? '' : 's'}
      </p>

      {documents.length === 0 ? (
        <div className="empty panel">
          <h3>No documents yet</h3>
          <p>Add a nickname, a category, and an expiry date. Leave identity numbers out.</p>
          <button type="button" className="btn btn-primary" onClick={openCreate}>Add document</button>
        </div>
      ) : visible.length === 0 ? (
        <div className="empty panel">
          <h3>No matches</h3>
          <p>Try another nickname, category, or status.</p>
          <button type="button" className="btn btn-ghost" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
        </div>
      ) : (
        <ul className="doc-grid">
          {visible.map((document) => {
            const meta = getCategory(document.category)
            const days = daysRemaining(document)
            return (
              <li key={document.id} className="doc-card">
                <div className="doc-card-top">
                  <span className={`cat-icon cat-${document.category}`} aria-hidden="true">
                    <Icon name={document.category} size={18} />
                  </span>
                  <StatusBadge status={statusOf(document)} />
                </div>
                <h3>{document.label}</h3>
                <p className="muted">{meta?.label}{document.holder ? ` · ${document.holder}` : ''}</p>
                {document.issuer && <p className="issuer">{document.issuer}</p>}
                <dl className="doc-facts">
                  <div>
                    <dt>Expiry</dt>
                    <dd>{formatDisplayDate(document.expiryDate)}</dd>
                  </div>
                  <div>
                    <dt>Remaining</dt>
                    <dd>{daysPhrase(days)}</dd>
                  </div>
                  <div>
                    <dt>Reminder</dt>
                    <dd>{document.reminderDays} days before</dd>
                  </div>
                </dl>
                {document.notes && <p className="doc-notes">{document.notes}</p>}
                <div className="doc-card-actions">
                  <Link className="text-link" to={`/guides#${document.category}`}>Renewal guide</Link>
                  <div className="row-actions">
                    <button type="button" className="btn btn-small btn-ghost" onClick={() => openEdit(document)}>
                      <Icon name="edit" size={16} /> Edit
                    </button>
                    <button type="button" className="btn btn-small btn-ghost" onClick={() => askDelete(document)}>
                      <Icon name="trash" size={16} /> Delete
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
