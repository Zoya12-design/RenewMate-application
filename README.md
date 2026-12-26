# RenewMate — Smart Document Expiry & Renewal Assistant

**Keep important document deadlines organized in one place.**

<https://renewmate-tau.vercel.app>

**[🚀 Open Live Demo](https://renewmate-tau.vercel.app)**

RenewMate is a React application that helps users organize important document expiry dates, monitor upcoming renewals, and access general renewal guidance. Its dashboard brings document status and upcoming deadlines together so users can plan ahead.

> **Privacy note:** RenewMate is a browser-based assignment project. Do not enter real CNIC, passport, account, or other sensitive identification numbers, and do not store scans of official documents. Use a document nickname and expiry date only. Records are stored in the current browser with `localStorage`; there is no account or cloud backup.

## Features

- **Dashboard overview** — See total, valid, expiring-soon, and expired document counts.
- **Document management** — Add, edit, and delete document reminders across supported categories.
- **Expiry tracking** — Automatically calculate document status from its expiry date and reminder window.
- **Calendar view** — Review expiry dates by month and inspect documents due on a selected day.
- **Search and filters** — Find records by nickname, issuer, or notes; filter and sort the list.
- **Renewal guides** — Read general renewal guidance and visit relevant issuing-authority websites.
- **Preferences and backups** — Configure a default reminder window and export/import JSON backups.
- **Privacy checks** — Validate entries to discourage storing common identity-number patterns.

## Tech stack

| Technology | Role |
|---|---|
| React 19 | Component-based user interface |
| Vite 7 | Development server and production build |
| JavaScript | Application logic |
| React Router | Client-side page navigation |
| CSS | Responsive styling |
| localStorage | Browser-side data persistence |

## Screenshots

Add screenshots captured from your running application to a `screenshots/` directory, then embed them here. Suggested files:

- `screenshots/dashboard.png`
- `screenshots/documents.png`
- `screenshots/calendar.png`

For example, after adding the Dashboard screenshot:

```md
![RenewMate dashboard](screenshots/dashboard.png)
```

Only include screenshots that genuinely show the current application.

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Run locally

```bash
git clone https://github.com/Zoya12-design/RenewMate-application.git
cd RenewMate-application
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Build and test

Create the production build:

```bash
npm run build
```

Run the document/date/privacy logic checks:

```bash
npm run test:logic
```

Preview the production build:

```bash
npm run preview
```

## Project structure

```text
src/
  components/   Reusable UI components
  context/      Shared application state
  data/         Document categories and renewal guide content
  lib/          Date, document, privacy, and storage helpers
  pages/        Dashboard and application pages
  App.jsx       Application routes and providers
  main.jsx      React entry point
  styles.css    Responsive styling
public/         Static assets
check-logic.mjs Logic checks
```

## How it works

1. Add a document using a nickname, category, issuer/details as applicable, and expiry date.
2. RenewMate calculates its current status based on the expiry date and configured reminder window.
3. Use the dashboard, document list, and calendar to review upcoming deadlines.
4. Export a JSON backup from the app's backup controls to keep a copy of browser data.

## Assignment: Session 17

This project was developed for the **Vibe Coding & AI Agents — Batch 20** React application assignment.

**Problem:** People can lose track of expiry dates for identity documents, licences, insurance policies, student cards, and certificates.

**Solution:** RenewMate provides a single place to record document reminders, check expiry status, review deadlines on a calendar, and read general renewal guidance.

**Key implementation areas:** React components and routing, shared application state, form validation, date calculations, browser persistence, JSON backup/import, and logic checks.

## Limitations

- This is an assignment MVP; it does not include user accounts, a backend, or cross-device synchronization.
- Data is stored in the current browser. Export a backup before clearing browser data or changing devices.
- Expiry indicators update while the application is in use; they are not a guaranteed background or push-notification service.
- Renewal requirements may change. Confirm current instructions, fees, and documents with the relevant issuing authority.

## Author

**Zoya Hulio**

- GitHub: [@Zoya12-design](https://github.com/Zoya12-design)
- Portfolio: [zoya-hulio-portfolio.netlify.app](https://zoya-hulio-portfolio.netlify.app)
- LinkedIn: [linkedin.com/in/zoya-hulio](https://linkedin.com/in/zoya-hulio)

---

*Built with React and Vite.*
