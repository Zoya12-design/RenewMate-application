import { useLocation } from 'react-router-dom'
import Icon from './Icon'

const TITLES = {
  '/': ['Dashboard', 'What is valid, due, and overdue.'],
  '/documents': ['Documents', 'Search, filter, and update every reminder.'],
  '/calendar': ['Calendar', 'Expiry dates laid out by month.'],
  '/guides': ['Renewal guides', 'Official Pakistani routes for each category.'],
  '/settings': ['Settings', 'Reminders, backup, and privacy.'],
}

export default function Topbar({ onMenu, onAdd }) {
  const { pathname } = useLocation()
  const [title, subtitle] = TITLES[pathname] || TITLES['/']

  return (
    <header className="topbar">
      <div className="topbar-title">
        <button type="button" className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu" aria-controls="app-sidebar">
          <Icon name="menu" />
        </button>
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
      <button type="button" className="btn btn-primary" onClick={onAdd}>
        <Icon name="plus" />
        <span>Add document</span>
      </button>
    </header>
  )
}
