import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CATEGORIES } from '../data/categories'
import { GUIDES } from '../data/guides'
import Icon from '../components/Icon'

export default function GuidesPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return undefined
    const node = document.getElementById(hash.slice(1))
    node?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return undefined
  }, [hash])

  return (
    <div className="page">
      <section className="guide-intro panel">
        <div>
          <p className="eyebrow">Official routes</p>
          <h2>Renew with the authority that issued the document.</h2>
          <p>
            These notes summarise public government pages. Fees, forms, and delivery rules change, so confirm them on the linked site before you pay. RenewMate does not submit applications.
          </p>
        </div>
        <p className="privacy-note">
          Never paste a CNIC number, passport number, registration number, or scan into this app. Upload those only on the official portal.
        </p>
      </section>
      <nav className="chip-row guide-jumps" aria-label="Guide categories">
        {CATEGORIES.map((category) => (
          <a key={category.id} className="chip" href={`#${category.id}`}>{category.label}</a>
        ))}
      </nav>
      <div className="guide-grid">
        {GUIDES.map((guide) => {
          const category = CATEGORIES.find((item) => item.id === guide.id)
          return (
            <article key={guide.id} id={guide.id} className="guide-card panel">
              <header className="guide-card-head">
                <span className={`cat-icon cat-${guide.id}`} aria-hidden="true">
                  <Icon name={guide.id} />
                </span>
                <div>
                  <h3>{category?.label}</h3>
                  <p>{category?.short}</p>
                </div>
              </header>
              <p>{guide.summary}</p>
              <ol className="steps">
                {guide.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
              <div className="link-list">
                {guide.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                    <span>
                      <strong>{link.label}</strong>
                      <small>{link.note}</small>
                    </span>
                    <Icon name="external" size={16} />
                  </a>
                ))}
              </div>
              <Link className="text-link" to={`/documents?category=${guide.id}`}>View {category?.label} reminders</Link>
            </article>
          )
        })}
      </div>
    </div>
  )
}
