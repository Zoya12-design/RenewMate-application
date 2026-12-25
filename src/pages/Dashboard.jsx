import { Link, useOutletContext } from 'react-router-dom'
import { CATEGORIES } from '../data/categories'
import { useApp } from '../context/AppContext'
import { greeting, formatDisplayDate } from '../lib/dates'
import { daysPhrase, daysRemaining, mostUrgent, statusOf, summarize } from '../lib/documents'
import Icon from '../components/Icon'
import StatusBadge from '../components/StatusBadge'

export default function Dashboard() {
  const { documents, settings } = useApp()
  const { openCreate, openEdit, askDelete } = useOutletContext()
  const { counts, byCategory } = summarize(documents)
  const urgent = mostUrgent(documents)
  const attention = [...documents]
    .filter((document) => statusOf(document) !== 'valid')
    .sort((a, b) => daysRemaining(a) - daysRemaining(b))
  const maxCategory = Math.max(1, ...Object.values(byCategory))

  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>{greeting(settings.displayName)}</h2>
          <p className="lede">
            {counts.total === 0
              ? 'Add a nickname and an expiry date to start tracking.'
              : `${counts.expired} overdue and ${counts.expiring} inside their reminder windows.`}
          </p>
        </div>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            <Icon name="plus" /> Add document
          </button>
          <Link className="btn btn-ghost" to="/calendar">View calendar</Link>
        </div>
      </section>

      {urgent && (
        <section className={`banner banner-${statusOf(urgent) === 'expired' ? 'bad' : 'warn'}`}>
          <div>
            <strong>{urgent.label}</strong>
            <span> {daysPhrase(daysRemaining(urgent))}.</span>
          </div>
          <button type="button" className="btn btn-small" onClick={() => openEdit(urgent)}>Review</button>
        </section>
      )}
      {!urgent && counts.total > 0 && (
        <section className="banner banner-ok">Every tracked item is outside its reminder window.</section>
      )}

      <section className="stats" aria-label="Document statistics">
        <Stat to="/documents" label="Total" value={counts.total} hint="Tracked reminders" />
        <Stat to="/documents?status=valid" label="Valid" value={counts.valid} hint="Outside the reminder window" tone="ok" />
        <Stat to="/documents?status=expiring" label="Expiring Soon" value={counts.expiring} hint="Inside the reminder window" tone="warn" />
        <Stat to="/documents?status=expired" label="Expired" value={counts.expired} hint="Date has passed" tone="bad" />
      </section>

      <div className="split">
        <section className="panel">
          <header className="panel-head">
            <h3>Needs attention</h3>
            <Link to="/documents">Open documents</Link>
          </header>
          {attention.length === 0 ? (
            <div className="empty">
              <h3>{counts.total === 0 ? 'No documents yet' : 'Nothing due'}</h3>
              <p>
                {counts.total === 0
                  ? 'Example reminders load the first time you open RenewMate. If you cleared them, add one yourself.'
                  : 'Valid items stay on the documents list and the calendar.'}
              </p>
              <button type="button" className="btn btn-primary" onClick={openCreate}>Add document</button>
            </div>
          ) : (
            <ul className="attention-list">
              {attention.map((document) => {
                const category = CATEGORIES.find((item) => item.id === document.category)
                const days = daysRemaining(document)
                return (
                  <li key={document.id} className="attention-row">
                    <span className={`cat-icon cat-${document.category}`} aria-hidden="true">
                      <Icon name={document.category} size={18} />
                    </span>
                    <div className="attention-copy">
                      <strong>{document.label}</strong>
                      <span>{category?.label} · {formatDisplayDate(document.expiryDate)} · {daysPhrase(days)}</span>
                    </div>
                    <StatusBadge status={statusOf(document)} />
                    <div className="row-actions">
                      <button type="button" className="icon-btn" aria-label={`Edit ${document.label}`} onClick={() => openEdit(document)}>
                        <Icon name="edit" size={18} />
                      </button>
                      <button type="button" className="icon-btn" aria-label={`Delete ${document.label}`} onClick={() => askDelete(document)}>
                        <Icon name="trash" size={18} />
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section className="panel">
          <header className="panel-head">
            <h3>By category</h3>
            <Link to="/guides">Renewal guides</Link>
          </header>
          <ul className="category-list">
            {CATEGORIES.map((category) => {
              const count = byCategory[category.id]
              return (
                <li key={category.id}>
                  <Link to={`/documents?category=${category.id}`} className="category-row">
                    <span className={`cat-icon cat-${category.id}`} aria-hidden="true">
                      <Icon name={category.id} size={18} />
                    </span>
                    <span className="category-copy">
                      <strong>{category.label}</strong>
                      <small>{category.short}</small>
                    </span>
                    <span className="bar" aria-hidden="true">
                      <span style={{ width: `${(count / maxCategory) * 100}%` }} />
                    </span>
                    <em>{count}</em>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}

function Stat({ to, label, value, hint, tone = 'neutral' }) {
  return (
    <Link className={`stat-card tone-${tone}`} to={to}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{hint}</small>
    </Link>
  )
}
