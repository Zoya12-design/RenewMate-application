import { NavLink } from 'react-router-dom'
import { statusOf } from '../lib/documents'
import { useApp } from '../context/AppContext'
import Icon from './Icon'

const LINKS = [
  { to: '/', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/documents', label: 'Documents', icon: 'documents', badge: true },
  { to: '/calendar', label: 'Calendar', icon: 'calendar' },
  { to: '/guides', label: 'Renewal guides', icon: 'book' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

export default function Sidebar({ open, onNavigate }) {
  const { documents } = useApp()
  const attention = documents.filter((document) => statusOf(document) !== 'valid').length

  return (
    <aside className={open ? 'sidebar open' : 'sidebar'} id="app-sidebar">
      <NavLink to="/" className="brand" onClick={onNavigate}>
        <span className="brand-mark" aria-hidden="true">R</span>
        <span>
          <strong>RenewMate</strong>
          <small>Expiry & renewal assistant</small>
        </span>
      </NavLink>
      <nav className="side-nav" aria-label="Primary">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={onNavigate}
          >
            <Icon name={link.icon} />
            <span>{link.label}</span>
            {link.badge && attention > 0 && (
              <em className="nav-badge">{attention}</em>
            )}
          </NavLink>
        ))}
      </nav>
      <p className="side-note">
        <Icon name="shield" size={16} />
        <span>Nicknames and dates stay in this browser. Identity numbers are rejected.</span>
      </p>
    </aside>
  )
}
