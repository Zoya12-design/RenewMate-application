import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { getCategory } from '../data/categories'
import { useApp } from '../context/AppContext'
import { formatDisplayDate, formatISODate, formatMonth, monthMatrix, sameDay, startOfToday } from '../lib/dates'
import { daysPhrase, daysRemaining, statusOf } from '../lib/documents'
import Icon from '../components/Icon'
import StatusBadge from '../components/StatusBadge'

export default function CalendarPage() {
  const { documents } = useApp()
  const { openEdit, askDelete } = useOutletContext()
  const today = startOfToday()
  const [cursor, setCursor] = useState(() => ({
    year: today.getFullYear(),
    month: today.getMonth(),
    selected: formatISODate(today),
  }))

  const byDate = useMemo(() => {
    const map = new Map()
    documents.forEach((document) => {
      const list = map.get(document.expiryDate) || []
      list.push(document)
      map.set(document.expiryDate, list)
    })
    return map
  }, [documents])

  const weeks = monthMatrix(cursor.year, cursor.month)
  const selectedDocs = [...(byDate.get(cursor.selected) || [])].sort((a, b) => a.label.localeCompare(b.label))
  const monthCount = documents.filter((document) => {
    const [year, month] = document.expiryDate.split('-').map(Number)
    return year === cursor.year && month - 1 === cursor.month
  }).length

  function shift(delta) {
    const next = new Date(cursor.year, cursor.month + delta, 1)
    setCursor((current) => ({ ...current, year: next.getFullYear(), month: next.getMonth() }))
  }

  function selectDay(date) {
    setCursor({ year: date.getFullYear(), month: date.getMonth(), selected: formatISODate(date) })
  }

  return (
    <div className="page calendar-layout">
      <section className="panel calendar-panel">
        <header className="calendar-head">
          <div>
            <h2>{formatMonth(cursor.year, cursor.month)}</h2>
            <p>{monthCount} expir{monthCount === 1 ? 'y' : 'ies'} this month</p>
          </div>
          <div className="calendar-nav">
            <button type="button" className="icon-btn" onClick={() => shift(-1)} aria-label="Previous month">
              <Icon name="chevronLeft" />
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={() => selectDay(today)}
            >
              Today
            </button>
            <button type="button" className="icon-btn" onClick={() => shift(1)} aria-label="Next month">
              <Icon name="chevronRight" />
            </button>
          </div>
        </header>
        <div className="weekdays" aria-hidden="true">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <span key={day}>{day}</span>)}
        </div>
        <div className="calendar-grid" role="grid" aria-label="Expiry calendar">
          {weeks.flat().map((date) => {
            const iso = formatISODate(date)
            const items = byDate.get(iso) || []
            const outside = date.getMonth() !== cursor.month
            const selected = iso === cursor.selected
            const isToday = sameDay(date, today)
            return (
              <button
                key={iso}
                type="button"
                role="gridcell"
                className={[
                  'cal-cell',
                  outside ? 'is-outside' : '',
                  selected ? 'is-selected' : '',
                  isToday ? 'is-today' : '',
                ].filter(Boolean).join(' ')}
                onClick={() => selectDay(date)}
                aria-label={`${formatDisplayDate(iso)}, ${items.length} document${items.length === 1 ? '' : 's'}`}
                aria-selected={selected}
              >
                <span>{date.getDate()}</span>
                <span className="dots">
                  {items.slice(0, 3).map((document) => (
                    <i key={document.id} className={`dot dot-${statusOf(document)}`} />
                  ))}
                </span>
              </button>
            )
          })}
        </div>
        <p className="legend">
          <i className="dot dot-valid" /> Valid
          <i className="dot dot-expiring" /> Expiring Soon
          <i className="dot dot-expired" /> Expired
        </p>
      </section>

      <section className="panel day-panel">
        <header className="panel-head">
          <h3>{formatDisplayDate(cursor.selected)}</h3>
          <Link to="/documents">All documents</Link>
        </header>
        {selectedDocs.length === 0 ? (
          <div className="empty">
            <h3>Nothing expires</h3>
            <p>Pick another day, or add a document with this expiry date.</p>
          </div>
        ) : (
          <ul className="day-list">
            {selectedDocs.map((document) => (
              <li key={document.id}>
                <div>
                  <strong>{document.label}</strong>
                  <span>{getCategory(document.category)?.label} · {daysPhrase(daysRemaining(document))}</span>
                </div>
                <StatusBadge status={statusOf(document)} />
                <div className="row-actions">
                  <button type="button" className="btn btn-small btn-ghost" onClick={() => openEdit(document)}>Edit</button>
                  <button type="button" className="btn btn-small btn-ghost" onClick={() => askDelete(document)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
